# Changelog - Application de Gestion de Chantiers

## Version 2.0 - Ajout des détails de documents

### Nouvelles fonctionnalités

#### 1. Composant de détail de document
- **Nouveau composant**: `DocumentDetailComponent`
- **Localisation**: `src/app/components/document-detail/`
- **Fonctionnalités**:
  - Affichage des détails complets d'un document
  - Interface avec onglets "ARTICLES" et "DESCRIPTION"
  - Liste des articles avec quantités commandées et reçues
  - Design responsive et cohérent avec l'application

#### 2. Intégration API
- **Endpoint**: `/api/recherche/tbdata?tablere=batidocd&val={documentId}`
- **Méthode**: GET
- **Traitement**: Conversion automatique des données API vers le format de l'interface
- **Fallback**: Données de test en cas d'erreur API

#### 3. Navigation améliorée
- **Clic sur document**: Ouvre maintenant le détail en dialog plein écran
- **Bouton retour**: Ferme le dialog et retourne à la liste
- **Bouton actualiser**: Recharge les données du document

### Modifications apportées

#### Composant ApproSection
- **Fichier**: `src/app/components/appro-section/appro-section.ts`
- **Changements**:
  - Import du nouveau `DocumentDetailComponent`
  - Modification de `selectDocument()` pour ouvrir le dialog de détail
  - Passage des paramètres `documentId` et `chantierId`

#### Styles globaux
- **Fichier**: `src/styles.scss`
- **Ajouts**: Styles pour les dialogs plein écran (déjà présents)

### Structure des données

#### Interface DocumentDetail
```typescript
interface DocumentDetail {
  id: string;
  name: string;
  description?: string;
  articles: DocumentArticle[];
  status: string;
  date: string;
}
```

#### Interface DocumentArticle
```typescript
interface DocumentArticle {
  id: string;
  name: string;
  description: string;
  code: string;
  unit: string;
  quantityOrdered: number;
  quantityReceived: number;
}
```

### Utilisation

1. **Accès aux détails**: Cliquer sur n'importe quel document dans la liste Appro
2. **Navigation**: Utiliser le bouton retour (flèche) pour fermer
3. **Actualisation**: Utiliser le bouton actualiser pour recharger les données
4. **Onglets**: Basculer entre "ARTICLES" et "DESCRIPTION"

### API Integration

Le composant est configuré pour utiliser l'API réelle :
```typescript
const apiUrl = `/api/recherche/tbdata?tablere=batidocd&val=${this.documentId}`;
```

En cas d'erreur API, le composant utilise des données de test basées sur les exemples fournis.

### Fonctionnalités futures

- Édition des documents (bouton FAB présent)
- Gestion des statuts de réception
- Historique des modifications
- Export des données

## Version 1.0 - Fonctionnalités de base

### Fonctionnalités existantes
- Menu de navigation avec couleur de texte corrigée
- Système d'ajout d'articles avec compteurs
- Interface de sélection d'articles
- Recherche et filtrage d'articles

