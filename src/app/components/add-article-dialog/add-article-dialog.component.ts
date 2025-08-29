import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ArticleListDialogComponent } from '../article-list-dialog/article-list-dialog.component';
import { MatDialog } from '@angular/material/dialog';

export interface Article {
  id: string;
  name: string;
  description: string;
  quantity: number;
}

@Component({
  selector: 'app-add-article-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './add-article-dialog.html',
  styleUrl: './add-article-dialog.scss'
})
export class AddArticleDialogComponent implements OnInit {
  selectedArticles: Article[] = [];

  constructor(
    private dialogRef: MatDialogRef<AddArticleDialogComponent>,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    // Initialisation du composant
  }

  closeDialog() {
    this.dialogRef.close();
  }

  validateSelection() {
    this.dialogRef.close(this.selectedArticles);
  }

  searchArticles(event: any) {
    const searchTerm = event.target.value;
    console.log('Recherche:', searchTerm);
    // Implémentation de la recherche
  }

  openArticlesList() {
    const dialogRef = this.dialog.open(ArticleListDialogComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      maxHeight: '100vh',
      panelClass: 'fullscreen-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.length > 0) {
        result.forEach((article: any) => {
          this.addArticleToSelection(article);
        });
      }
    });
  }

  addArticleToSelection(article: any) {
    const existingArticle = this.selectedArticles.find(a => a.id === article.id);
    
    if (existingArticle) {
      // Si l'article existe déjà, ajouter la quantité sélectionnée
      existingArticle.quantity += article.quantity || 1;
    } else {
      // Sinon, ajouter l'article avec sa quantité sélectionnée
      this.selectedArticles.push({
        id: article.id,
        name: article.name,
        description: article.description,
        quantity: article.quantity || 1
      });
    }
  }

  decreaseQuantity(article: Article) {
    if (article.quantity > 1) {
      article.quantity -= 1;
    } else {
      this.removeArticle(article);
    }
  }

  removeArticle(article: Article) {
    const index = this.selectedArticles.findIndex(a => a.id === article.id);
    if (index > -1) {
      this.selectedArticles.splice(index, 1);
    }
  }
}
