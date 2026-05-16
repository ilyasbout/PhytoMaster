# PhytoMix Lab Maroc

**Plateforme d'aide à la décision phytosanitaire pour le marché marocain.**

> Décider avant de mélanger.

---

## ⚠️ Avertissement légal important

Cet outil est une **aide à la décision uniquement**. Il ne constitue pas une autorisation d'usage, une recommandation officielle, ni une garantie de compatibilité.

**L'étiquette homologuée ONSSA, la Fiche de Données de Sécurité (FDS), la fiche technique et le jar test priment toujours sur toute donnée de cette plateforme.**

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- npm ou yarn

### Installation

```bash
# Installer les dépendances
npm install

# Démarrer en développement
npm run dev
```

Le site sera accessible sur `http://localhost:3000`.

### Build production

```bash
npm run build
```

Les fichiers statiques seront générés dans le dossier `out/`.

### Déploiement Vercel

```bash
# Via CLI Vercel
npx vercel --prod
```

### Déploiement GitHub Pages

```bash
# Build
npm run build

# Déployer le dossier out/ sur GitHub Pages
# Configurer dans Settings > Pages > Source: GitHub Actions ou dossier /out
```

---

## 📁 Structure du projet

```
src/
├── app/                          # Pages Next.js (App Router)
│   ├── page.tsx                  # Dashboard
│   ├── matieres-actives/         # Base matières actives
│   ├── produits/                 # Produits commerciaux ONSSA
│   ├── tank-mix/                 # Tank Mix Analyzer
│   ├── ordre-incorporation/      # Ordre d'incorporation
│   ├── formulations/             # Bibliothèque formulations
│   ├── resistance/               # FRAC/IRAC/HRAC + Rotation Checker
│   ├── checklist/                # Checklist validation
│   ├── fiche-melange/            # Fiche mélange PDF/print
│   └── import-export/            # Import/Export JSON
├── components/
│   ├── layout/                   # Sidebar, MobileNav
│   ├── ui/                       # Badge, DisclaimerBanner
│   └── features/                 # Cards, ScoreDisplay
├── data/
│   ├── activeIngredients.json    # Base matières actives
│   ├── commercialProducts.json   # Produits commerciaux
│   └── formulations.json         # Types de formulation
└── lib/
    ├── types.ts                  # Types TypeScript
    ├── tankMixAnalyzer.ts        # Moteur d'analyse mélange
    └── utils.ts                  # Utilitaires
```

---

## ➕ Ajouter une matière active

Éditer `src/data/activeIngredients.json` et ajouter un objet conforme à cette structure :

```json
{
  "id": "ma-xxx",
  "name_fr": "Nom de la matière active",
  "name_en": "English name",
  "category": "Insecticide",
  "moa_system": "IRAC",
  "moa_group": "4A",
  "moa_description": "Description du mode d'action",
  "chemical_family": "Famille chimique",
  "resistance_risk": "Moyen",
  "systemicity": "Systémique",
  "main_target_groups": ["Pucerons", "Aleurodes"],
  "formulation_types_possible": ["SC", "WG"],
  "notes": "Notes et alertes de mélange",
  "source_status": "verified_moa",
  "sources": [
    {
      "type": "moa_reference",
      "url": "https://irac-online.org/...",
      "date": "2024-01",
      "label": "IRAC MoA Classification"
    }
  ],
  "last_verified_date": "2024-01-01",
  "morocco_note": "Usages Maroc : vérifier les produits enregistrés ONSSA"
}
```

**⚠️ Ne pas renseigner doses, cultures, DAR/PHI sans source ONSSA vérifiée.**

---

## ➕ Ajouter un produit commercial ONSSA

Éditer `src/data/commercialProducts.json` :

```json
{
  "id": "cp-xxx",
  "trade_name": "NOM COMMERCIAL",
  "holder": "Titulaire AMM",
  "supplier": "Fournisseur distributeur",
  "category": "Fongicide",
  "active_ingredients": [
    { "name": "Tébuconazole", "concentration": "25", "unit": "%" }
  ],
  "formulation_type": "EC",
  "onssa_registration_number": "M-XXXXX",
  "morocco_status": "verified",
  "authorized_uses": [
    {
      "crop": "Tomate",
      "target": "Oïdium",
      "dose": "0.5",
      "dose_unit": "L/ha",
      "phi_dar": "7 jours",
      "max_applications": 3,
      "remarks": "",
      "source": "Étiquette ONSSA — N° M-XXXXX — Date vérification"
    }
  ],
  "label_file_url": null,
  "sds_file_url": null,
  "technical_sheet_url": null,
  "last_verified_date": "2024-01-01",
  "verification_notes": "Vérifié sur index ONSSA le 01/01/2024"
}
```

**Règles impératives :**
- Le `onssa_registration_number` doit être vérifié sur [https://eservice.onssa.gov.ma/IndPesticide.aspx](https://eservice.onssa.gov.ma/IndPesticide.aspx)
- Les `authorized_uses` ne doivent être renseignés qu'avec source documentée (étiquette + numéro)
- Si non vérifié : mettre `"morocco_status": "to_verify"` et laisser `authorized_uses: []`

---

## ✅ Vérifier une donnée

1. Accéder à l'[index ONSSA](https://eservice.onssa.gov.ma/IndPesticide.aspx)
2. Rechercher le produit par nom commercial ou matière active
3. Télécharger l'étiquette officielle
4. Mettre à jour `morocco_status` → `"verified"` et `last_verified_date`
5. Renseigner `authorized_uses` uniquement à partir de l'étiquette officielle

---

## 🌍 Déploiement

### Option A : Vercel (recommandé)

1. Fork ce repo sur GitHub
2. Connecter à Vercel.com
3. Import du projet → déploiement automatique
4. URL publique générée

### Option B : GitHub Pages (export statique)

```bash
npm run build
# Le dossier out/ contient le site statique
# Activer GitHub Pages dans les settings du repo
```

### Option C : Serveur auto-hébergé

```bash
npm run build
npm start
# ou avec PM2 :
pm2 start npm --name "phytomix" -- start
```

---

## 📚 Sources officielles

| Source | URL |
|--------|-----|
| Index Phytosanitaire ONSSA | https://eservice.onssa.gov.ma/IndPesticide.aspx |
| Homologation ONSSA | https://www.onssa.gov.ma/intrants-agricoles-ia/homologation-des-intrants-chimiques/les-pesticides-a-usage-agricole/ |
| IRAC MoA Classification | https://irac-online.org/mode-of-action/classification-online/ |
| FRAC Code List | https://www.frac.info/ |
| HRAC Global MoA 2026 | https://hracglobal.com/tools/2026-hrac-global-herbicide-moa-classification |

---

## ⚖️ Limites scientifiques et réglementaires

1. **Cet outil ne remplace pas l'homologation ONSSA.** Tout usage de pesticide au Maroc est soumis à une homologation nationale.
2. **Les données MoA sont internationales.** Les groupes FRAC/IRAC/HRAC sont valables globalement, mais les usages, doses et DAR/PHI sont spécifiques à chaque produit commercial national.
3. **La base de données initiale est incomplète.** Elle contient 17 matières actives et 8 produits exemples — à compléter avec des données ONSSA vérifiées.
4. **Le Tank Mix Analyzer est indicatif.** Il applique des règles générales agronomes mais ne peut pas prédire toutes les interactions. Le jar test reste obligatoire.
5. **Les données non vérifiées doivent être traitées comme incomplètes.** Un statut `to_verify` signifie que la donnée n'a pas été confirmée sur source officielle.

---

## 🏗️ Technologies

- **Framework :** Next.js 14 (App Router)
- **Langage :** TypeScript
- **Styles :** Tailwind CSS
- **Icônes :** Lucide React
- **Base de données :** JSON statique (local)
- **Export :** Site statique (next export)

---

## 📄 Licence

Usage professionnel interne. Données scientifiques soumises aux droits des organisations FRAC, IRAC, HRAC et ONSSA.

---

*PhytoMix Lab Maroc — v1.0 — 2025*
