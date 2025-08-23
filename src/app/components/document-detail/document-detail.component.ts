import { Component, OnInit, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { HttpClient } from '@angular/common/http';
import { ApproService } from '../../services/appro';

export interface DocumentArticle {
  id: string;
  name: string;
  description: string;
  code: string;
  unit: string;
  quantityOrdered: number;
  quantityReceived: number;
}

export interface DocumentDetail {
  id: string;
  name: string;
  description?: string;
  articles: DocumentArticle[];
  status: string;
  date: string;
}

@Component({
  selector: 'app-document-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatIconModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatDialogModule
  ],
  templateUrl: './document-detail.html',
  styleUrl: './document-detail.scss'
})
export class DocumentDetailComponent implements OnInit {
  documentId: string = '';
  chantierId: string = '';
  documentDetails: DocumentDetail | null = null;
  loading: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private approService: ApproService,
    private dialogRef: MatDialogRef<DocumentDetailComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { documentId: string; chantierId: string }
  ) {}

  ngOnInit() {
    // Utiliser les données passées par le dialog ou les paramètres de route
    this.documentId = this.data?.documentId || this.route.snapshot.paramMap.get('documentId') || '';
    this.chantierId = this.data?.chantierId || this.route.snapshot.paramMap.get('chantierId') || '';
    this.loadDocumentDetails();
  }

  loadDocumentDetails() {
    this.loading = true;
    
    // Appel API pour récupérer les détails du document
    this.approService.getBatidocdDetails(this.documentId).subscribe({
      next: (data) => {
        this.processDocumentData(data);
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des détails du document:', error);
        this.loading = false;
        // En cas d'erreur, utiliser des données de test pour la démonstration
        this.loadTestData();
      }
    });
  }

  private processDocumentData(data: any) {
    // Traitement des données reçues de l'API
    // Cette méthode devra être adaptée selon la structure réelle des données
    if (data && Array.isArray(data) && data.length > 0) {
      this.documentDetails = {
        id: this.documentId,
        name: this.documentId,
        description: data[0].description || '',
        articles: data.map((item: any) => ({
          id: item.id || item.Art_Code || '',
          name: item.name || item.Art_Nom || 'Article',
          description: item.description || item.Art_Description || '',
          code: item.code || item.Art_Code || '',
          unit: item.unit || item.Art_Unite || 'U',
          quantityOrdered: item.quantityOrdered || item.Qte_Commandee || 0,
          quantityReceived: item.quantityReceived || item.Qte_Recue || 0
        })),
        status: data[0].status || 'En cours',
        date: data[0].date || new Date().toISOString()
      };
    } else {
      this.documentDetails = null;
    }
  }

  private loadTestData() {
    // Données de test basées sur les images fournies
    setTimeout(() => {
      this.documentDetails = {
        id: this.documentId,
        name: this.documentId,
        description: 'Document de commande pour le chantier ' + this.chantierId,
        articles: [
          {
            id: '1',
            name: 'MARBRE DIVERS',
            description: 'Marbre pour revêtement',
            code: 'MAR001',
            unit: 'M2',
            quantityOrdered: 21,
            quantityReceived: 0
          },
          {
            id: '2',
            name: 'FOURNITURE DIVERS',
            description: 'Fournitures diverses pour construction',
            code: 'FOU001',
            unit: 'M2',
            quantityOrdered: 2,
            quantityReceived: 0
          }
        ],
        status: 'En cours',
        date: new Date().toISOString()
      };
      this.loading = false;
    }, 1000);
  }

  goBack() {
    if (this.dialogRef) {
      this.dialogRef.close();
    } else {
      this.router.navigate(['/chantier', this.chantierId, 'appro']);
    }
  }

  refreshData() {
    this.loadDocumentDetails();
  }

  editDocument() {
    console.log('Éditer le document:', this.documentId);
    // Ici on pourrait ouvrir un dialog d'édition ou naviguer vers une page d'édition
  }
}
