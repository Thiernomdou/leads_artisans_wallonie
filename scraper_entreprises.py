#!/usr/bin/env python3
"""
Scraper DataForSEO Google Maps — Artisans isolation Wallonie
=====================================================================
Prérequis :
    pip install requests python-dotenv

Variables d'environnement (.env.local ou variables système) :
    DATAFORSEO_LOGIN=votre_login
    DATAFORSEO_PASSWORD=votre_password

Utilisation :
    python scraper_entreprises.py
    python scraper_entreprises.py --resume   # reprend là où ça s'était arrêté
    python scraper_entreprises.py --commune charleroi  # une seule commune
"""

import json
import time
import sys
import os
import argparse
from pathlib import Path

try:
    import requests
except ImportError:
    print("❌ requests non installé. Lancez : pip install requests")
    sys.exit(1)

try:
    from dotenv import load_dotenv
    load_dotenv(".env.local")
    load_dotenv(".env")
except ImportError:
    pass  # python-dotenv optionnel

# ── Configuration ──────────────────────────────────────────────────────────────
DATAFORSEO_LOGIN    = os.getenv("DATAFORSEO_LOGIN", "")
DATAFORSEO_PASSWORD = os.getenv("DATAFORSEO_PASSWORD", "")
BASE_URL            = "https://api.dataforseo.com/v3/serp/google/maps/live/advanced"
SLEEP_BETWEEN_CALLS = 1.2   # secondes entre chaque appel API
MAX_RETRIES         = 3     # nombre de tentatives en cas d'erreur

DATA_DIR         = Path(__file__).parent / "data"
COMMUNES_FILE    = DATA_DIR / "communes.json"
ENTREPRISES_FILE = DATA_DIR / "entreprises.json"

# ── Helpers ────────────────────────────────────────────────────────────────────

def get_headers() -> dict:
    if not DATAFORSEO_LOGIN or not DATAFORSEO_PASSWORD:
        print("❌ DATAFORSEO_LOGIN et DATAFORSEO_PASSWORD doivent être définis.")
        print("   Créez un fichier .env.local avec :")
        print("   DATAFORSEO_LOGIN=votre_login")
        print("   DATAFORSEO_PASSWORD=votre_password")
        sys.exit(1)

    import base64
    creds = base64.b64encode(f"{DATAFORSEO_LOGIN}:{DATAFORSEO_PASSWORD}".encode()).decode()
    return {
        "Authorization": f"Basic {creds}",
        "Content-Type": "application/json",
    }


def search_maps(commune_nom: str) -> dict:
    """Appelle l'API DataForSEO Google Maps et retourne la réponse JSON."""
    payload = [
        {
            "keyword": f"isolation thermique {commune_nom}",
            "location_code": 2056,
            "language_code": "fr",
            "depth": 10,
        }
    ]
    resp = requests.post(BASE_URL, headers=get_headers(), json=payload, timeout=30)
    resp.raise_for_status()
    return resp.json()


def extract_entreprises(data: dict) -> list:
    """Extrait les entreprises depuis la réponse DataForSEO."""
    entreprises = []
    try:
        tasks = data.get("tasks", [])
        if not tasks:
            return []

        # Vérification du statut de la tâche
        task = tasks[0]
        status_code = task.get("status_code", 0)
        if status_code != 20000:
            print(f"  ⚠ Statut API : {task.get('status_message', 'inconnu')} ({status_code})")
            return []

        results = task.get("result", []) or []
        for result in results:
            items = result.get("items", []) or []
            for item in items:
                if item.get("type") != "maps_search":
                    continue

                rating_data = item.get("rating") or {}
                address_data = item.get("address_info") or {}

                # Construction adresse complète
                address = (
                    item.get("address")
                    or ", ".join(filter(None, [
                        address_data.get("address"),
                        address_data.get("city"),
                        address_data.get("zip"),
                    ]))
                    or ""
                )

                entreprise = {
                    "name":          item.get("title", "").strip(),
                    "address":       address.strip(),
                    "phone":         item.get("phone", "").strip(),
                    "website":       item.get("url", "").strip(),
                    "rating":        float(rating_data.get("value", 0) or 0),
                    "reviews_count": int(rating_data.get("votes_count", 0) or 0),
                    "latitude":      item.get("latitude"),
                    "longitude":     item.get("longitude"),
                    "category":      item.get("category", "").strip(),
                    "place_id":      item.get("place_id", "").strip(),
                    "cid":           item.get("cid", "").strip(),
                }

                if entreprise["name"]:
                    entreprises.append(entreprise)

    except Exception as exc:
        print(f"  ⚠ Erreur extraction : {exc}")

    # Tri par rating décroissant
    return sorted(entreprises, key=lambda x: (-(x["rating"]), -(x["reviews_count"])))


def load_json(path: Path, default):
    if path.exists():
        with open(path, "r", encoding="utf-8") as f:
            return json.load(f)
    return default


def save_json(path: Path, data) -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


# ── Main ───────────────────────────────────────────────────────────────────────

def main():
    parser = argparse.ArgumentParser(description="Scraper artisans isolation DataForSEO")
    parser.add_argument("--resume",   action="store_true", help="Reprend le scraping (ignore les communes déjà scrappées)")
    parser.add_argument("--commune",  type=str, default=None, help="Scrape une seule commune (par slug)")
    parser.add_argument("--force",    action="store_true", help="Re-scrape même les communes déjà faites")
    args = parser.parse_args()

    # Vérification du fichier communes
    if not COMMUNES_FILE.exists():
        print(f"❌ {COMMUNES_FILE} introuvable.")
        print("   Générez-le d'abord avec : npx tsx scripts/generate-communes.ts")
        sys.exit(1)

    communes = load_json(COMMUNES_FILE, [])
    print(f"📍 {len(communes)} communes chargées")

    # Filtrage si une commune spécifique est demandée
    if args.commune:
        communes = [c for c in communes if c["slug"] == args.commune]
        if not communes:
            print(f"❌ Commune '{args.commune}' introuvable dans communes.json")
            sys.exit(1)
        print(f"🎯 Mode commune unique : {communes[0]['nom']}")

    # Chargement des données existantes
    result: dict = load_json(ENTREPRISES_FILE, {})

    total = len(communes)
    scraped = 0
    skipped = 0
    errors = 0

    print(f"\n{'─'*60}")
    print(f"🚀 Démarrage du scraping — {total} communes à traiter")
    print(f"{'─'*60}\n")

    for idx, commune in enumerate(communes, 1):
        slug = commune["slug"]
        nom  = commune["nom"]

        prefix = f"Commune {idx}/{total} — {nom:<25}"

        # Skip si déjà scrappé (mode resume)
        if not args.force and slug in result and result[slug]:
            count = len(result[slug])
            print(f"{prefix} ✓ déjà scraped ({count} entrées)")
            skipped += 1
            continue

        # Tentatives avec retry
        success = False
        for attempt in range(1, MAX_RETRIES + 1):
            try:
                data = search_maps(nom)
                entreprises = extract_entreprises(data)
                result[slug] = entreprises

                print(f"{prefix} → {len(entreprises)} entreprises")
                save_json(ENTREPRISES_FILE, result)
                scraped += 1
                success = True
                break

            except requests.exceptions.HTTPError as exc:
                status = exc.response.status_code if exc.response else "?"
                print(f"{prefix} ✗ HTTP {status} (tentative {attempt}/{MAX_RETRIES})")

                if status == 429:
                    wait = 10 * attempt
                    print(f"  Rate limit — pause {wait}s...")
                    time.sleep(wait)
                elif status in (401, 403):
                    print("  ❌ Authentification refusée. Vérifiez DATAFORSEO_LOGIN/PASSWORD.")
                    sys.exit(1)
                else:
                    time.sleep(3)

            except requests.exceptions.ConnectionError:
                print(f"{prefix} ✗ Erreur connexion (tentative {attempt}/{MAX_RETRIES})")
                time.sleep(5)

            except requests.exceptions.Timeout:
                print(f"{prefix} ✗ Timeout (tentative {attempt}/{MAX_RETRIES})")
                time.sleep(3)

            except Exception as exc:
                print(f"{prefix} ✗ Erreur inattendue : {exc}")
                break

        if not success:
            errors += 1
            result[slug] = []  # Marque comme traité (liste vide)
            save_json(ENTREPRISES_FILE, result)

        # Pause entre les appels
        if idx < total:
            time.sleep(SLEEP_BETWEEN_CALLS)

    # ── Résumé ──────────────────────────────────────────────────────────────
    total_entreprises = sum(len(v) for v in result.values())
    communes_avec_resultats = sum(1 for v in result.values() if v)

    print(f"\n{'─'*60}")
    print(f"✅ Scraping terminé")
    print(f"   Scrappées  : {scraped} communes")
    print(f"   Ignorées   : {skipped} communes (déjà faites)")
    print(f"   Erreurs    : {errors} communes")
    print(f"   Résultats  : {total_entreprises} entreprises dans {communes_avec_resultats} communes")
    print(f"   Fichier    : {ENTREPRISES_FILE}")
    print(f"{'─'*60}")


if __name__ == "__main__":
    main()
