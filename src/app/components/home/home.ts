import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  // Variable pour savoir quelle question est ouverte (null = tout est fermé)
  openFaqIndex: number | null = null;

  // Nos données avec les questions et les réponses complètes
  faqs = [
    {
      question: 'Quels types de projets réalisez-vous ?',
      answer:
        "Nous réalisons tous types de travaux de rénovation d'intérieur : plâtrerie, peinture, pose de parquets, aménagement de cuisines et salles de bain, ainsi que la pose de films adhésifs architecturaux.",
    },
    {
      question: 'Intervenez-vous uniquement à Genève ?',
      answer:
        'Nous intervenons principalement sur le canton de Genève, mais nous nous déplaçons également dans tout le canton de Vaud pour étudier et réaliser vos projets.',
    },
    {
      question: 'Proposez-vous des devis gratuits ?',
      answer:
        'Oui, nous proposons des devis entièrement gratuits et sans engagement. Nous nous déplaçons sur place pour évaluer précisément vos besoins et vous conseiller.',
    },
    {
      question: 'Quels sont vos délais de réalisation ?',
      answer:
        "Les délais varient selon l'ampleur et la complexité du projet. Lors de la validation du devis, nous établissons un planning précis et nous nous engageons à le respecter rigoureusement.",
    },
    {
      question: "Est-il possible de vous confier la gestion complète d'un projet ?",
      answer:
        'Absolument. Nous pouvons prendre en charge votre projet de rénovation de A à Z, en coordonnant les différents artisans et corps de métier si nécessaire pour vous offrir une solution clé en main.',
    },
    {
      question: 'Quels types de matériaux utilisez-vous ?',
      answer:
        'Nous privilégions des matériaux de haute qualité, durables et professionnels, sélectionnés auprès de fournisseurs locaux et reconnus pour garantir des finitions impeccables et durables.',
    },
  ];

  // Fonction appelée au clic pour ouvrir/fermer une question
  toggleFaq(index: number) {
    // Si on clique sur la question déjà ouverte, on la ferme, sinon on l'ouvre
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }
}
