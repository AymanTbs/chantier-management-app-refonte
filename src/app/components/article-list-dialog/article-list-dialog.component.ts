import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { HttpClient } from '@angular/common/http';

export interface ArticleData {
  id: string;
  name: string;
  description: string;
  code: string;
}

export interface SelectedArticle extends ArticleData {
  quantity: number;
}

@Component({
  selector: 'app-article-list-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './article-list-dialog.html',
  styleUrl: './article-list-dialog.scss'
})
export class ArticleListDialogComponent implements OnInit {
  articles: ArticleData[] = [];
  filteredArticles: ArticleData[] = [];
  selectedArticles: SelectedArticle[] = [];
  loading: boolean = true;

  constructor(
    private dialogRef: MatDialogRef<ArticleListDialogComponent>,
    private http: HttpClient
  ) {}

  ngOnInit() {
    this.loadArticles();
  }

  loadArticles() {
    this.loading = true;
    
    // Simulation d'un appel API - remplacer par l'URL réelle
    // this.http.get<ArticleData[]>('/api/recherche/tbdata?tablere=batiArticle')
    
    // Données de test pour la démonstration
    setTimeout(() => {
      this.articles = [
        {
          id: '1',
          name: 'FOURNITURE DIVERS',
          description: 'BETON PRET A L\'EMPLOI',
          code: 'ART001'
        },
        {
          id: '2',
          name: 'MATERIAUX CONSTRUCTION',
          description: 'CIMENT PORTLAND 32.5',
          code: 'ART002'
        },
        {
          id: '3',
          name: 'OUTILLAGE',
          description: 'MARTEAU PIQUEUR ELECTRIQUE',
          code: 'ART003'
        },
        {
          id: '4',
          name: 'EQUIPEMENT SECURITE',
          description: 'CASQUE DE CHANTIER BLANC',
          code: 'ART004'
        },
        {
          id: '5',
          name: 'MATERIAUX ISOLATION',
          description: 'LAINE DE VERRE 100MM',
          code: 'ART005'
        }
      ];
      
      this.filteredArticles = [...this.articles];
      this.loading = false;
    }, 1000);
  }

  filterArticles(event: any) {
    const searchTerm = event.target.value.toLowerCase();
    
    if (!searchTerm) {
      this.filteredArticles = [...this.articles];
    } else {
      this.filteredArticles = this.articles.filter(article =>
        article.name.toLowerCase().includes(searchTerm) ||
        article.description.toLowerCase().includes(searchTerm) ||
        article.code.toLowerCase().includes(searchTerm)
      );
    }
  }

  selectArticle(article: ArticleData) {
    const existingArticle = this.selectedArticles.find(a => a.id === article.id);
    
    if (existingArticle) {
      existingArticle.quantity += 1;
    } else {
      this.selectedArticles.push({
        ...article,
        quantity: 1
      });
    }
  }

  increaseQuantity(article: ArticleData, event: Event) {
    event.stopPropagation();
    const selectedArticle = this.selectedArticles.find(a => a.id === article.id);
    if (selectedArticle) {
      selectedArticle.quantity += 1;
    }
  }

  decreaseQuantity(article: ArticleData, event: Event) {
    event.stopPropagation();
    const selectedArticle = this.selectedArticles.find(a => a.id === article.id);
    if (selectedArticle) {
      if (selectedArticle.quantity > 1) {
        selectedArticle.quantity -= 1;
      } else {
        this.removeArticle(article, event);
      }
    }
  }

  removeArticle(article: ArticleData, event: Event) {
    event.stopPropagation();
    const index = this.selectedArticles.findIndex(a => a.id === article.id);
    if (index > -1) {
      this.selectedArticles.splice(index, 1);
    }
  }

  isSelected(article: ArticleData): boolean {
    return this.selectedArticles.some(a => a.id === article.id);
  }

  getArticleQuantity(article: ArticleData): number {
    const selectedArticle = this.selectedArticles.find(a => a.id === article.id);
    return selectedArticle ? selectedArticle.quantity : 0;
  }

  getTotalQuantity(): number {
    return this.selectedArticles.reduce((total, article) => total + article.quantity, 0);
  }

  closeDialog() {
    this.dialogRef.close();
  }

  validateSelection() {
    this.dialogRef.close(this.selectedArticles);
  }
}

