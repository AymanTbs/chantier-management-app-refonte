import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { ApproService } from '../../services/appro';
import { ApproDocument } from '../../models/chantier.model';
import { AddArticleDialogComponent } from '../add-article-dialog/add-article-dialog.component';
import { DocumentDetailComponent } from '../document-detail/document-detail.component';

@Component({
  selector: 'app-appro-section',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './appro-section.html',
  styleUrl: './appro-section.scss'
})
export class ApproSectionComponent implements OnInit {
  chantierId: string = '';
  documents: ApproDocument[] = [];
  loading: boolean = true;
  displayedColumns: string[] = ["document", "percentage", "date", "status", "detail"];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private approService: ApproService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.chantierId = this.route.snapshot.paramMap.get('id') || '';
    this.loadApproData();
  }

  loadApproData() {
    this.loading = true;
    this.approService.getApproDocuments(this.chantierId).subscribe({
      next: (data: ApproDocument[]) => {
        this.documents = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Erreur lors du chargement des données Appro:', error);
        this.loading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/chantier', this.chantierId]);
  }

  refreshData() {
    this.loadApproData();
  }

  selectDocument(document: ApproDocument) {
    console.log('Document sélectionné:', document);
    
    // Ouvrir le dialog de détail du document
    const dialogRef = this.dialog.open(DocumentDetailComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      maxHeight: '100vh',
      panelClass: 'fullscreen-dialog',
      data: {
        documentId: document.Doc_Num,
        chantierId: this.chantierId
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Dialog fermé avec résultat:', result);
        // Rafraîchir les données si nécessaire
        this.refreshData();
      }
    });
  }

  addDocument() {
    const dialogRef = this.dialog.open(AddArticleDialogComponent, {
      width: '100vw',
      height: '100vh',
      maxWidth: '100vw',
      maxHeight: '100vh',
      panelClass: 'fullscreen-dialog'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.length > 0) {
        console.log('Articles sélectionnés:', result);
        // Ici on pourrait traiter les articles sélectionnés
        // Par exemple, les envoyer à l'API pour créer une demande d'achat
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR');
  }

  getStatusClass(percentage: number): string {
    if (percentage === 0) return 'status-0';
    if (percentage === 100) return 'status-100';
    return 'status-partial';
  }

  getStatusColor(valide: number): 'primary' | 'accent' | 'warn' {
    return valide === 1 ? 'primary' : 'warn';
  }

  getStatusText(valide: number): string {
    return valide === 1 ? 'Validé' : 'En attente';
  }
}
