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
  readonly services = [
    { title: 'Rénovation, plâtrerie et peinture', path: '/renovation', image: 'assets/updates/renovation-111113.webp', description: 'Des espaces repensés et des finitions soignées, du petit chantier à la rénovation complète.' },
    { title: 'Parquets', path: '/parquets', image: 'assets/updates/parquet-motif-1.webp', description: 'Pose, rénovation et finitions pour retrouver toute la chaleur du bois.' },
    { title: 'Films adhésifs architecturaux', path: '/films-adhesifs-architecturaux', image: 'assets/updates/films-cuisine-apres.webp', description: 'Transformez vos meubles, portes et surfaces sans travaux lourds.' },
    { title: 'Dalles et sols PVC', path: '/revetement-de-sol-en-dalle-de-pvc', image: 'assets/updates/pvc-ambiance-6.webp', description: 'Un revêtement moderne, résistant et facile à entretenir.' },
    { title: 'Feuilles de marbre', path: '/feuille-de-marbre', image: 'assets/updates/pierre-ambiance-6.webp', description: 'Le caractère de la pierre naturelle dans un revêtement fin et léger.' },
    { title: 'Étanchéité liquide', path: '/etancheite-liquide', image: 'assets/updates/etancheite-application-1.webp', description: 'Une protection continue contre l’humidité et les infiltrations.' },
  ];
  // Variable pour savoir quelle question est ouverte (null = tout est fermé)
  openFaqIndex: number | null = null;

  // Nos données avec les questions et les réponses complètes
  faqs = [
    {
      question: 'Quels types de projets réalisez-vous ?',
      answer:
        "Nous réalisons tous types de travaux de rénovation d'intérieur : plâtrerie, peinture, pose et rénovation de parquets, sols PVC, films adhésifs architecturaux, feuilles de marbre et étanchéité liquide, ainsi que l’aménagement de cuisines et de salles de bains.",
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
        'Nous privilégions des matériaux de haute qualité, durables et professionnels, sélectionnés auprès de fournisseurs locaux, européens et internationaux reconnus pour garantir des finitions impeccables et durables.',
    },
  ];

  // Fonction appelée au clic pour ouvrir/fermer une question
  toggleFaq(index: number) {
    // Si on clique sur la question déjà ouverte, on la ferme, sinon on l'ouvre
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }
}
