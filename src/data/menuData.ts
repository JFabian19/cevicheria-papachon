export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "ceviches",
    nombre: "Ceviches & Clásicos",
    items: [
      {
        nombre: "Ceviche Carretillero",
        descripcion: "Pesca del día fresca marinada en limón de pica, ají limo, acompañado de chicharrón de calamar crujiente, camote glaseado y choclo desgranado.",
        precio: "S/. 32.00",
        imagen: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Ceviche Mixto Especial",
        descripcion: "Combinación marina de pescado, calamar, langostino y pulpo con sazón marina artesanal y canchita chulpe.",
        precio: "S/. 35.00",
        imagen: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Leche de Pantera / Tigre",
        descripcion: "Concentrado de jugo cevichero con trozos de pescado frito y chicharrón marisquero.",
        precio: "S/. 18.00",
        imagen: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "chicharrones",
    nombre: "Chicharrones & Calientes",
    items: [
      {
        nombre: "Chicharrón de Calamar",
        descripcion: "Crujientes aros de calamar empanizados servidos con yuca frita y salsa tártara casera.",
        precio: "S/. 28.00",
        imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Jalea Marina Papachón",
        descripcion: "Gran mixtura de marisco frito al panko con filete de pescado doradito, sarza criolla y tártara marina.",
        precio: "S/. 42.00",
        imagen: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "arroces-y-pastas",
    nombre: "Arroces & Dúos",
    items: [
      {
        nombre: "Arroz con Mariscos Papachón",
        descripcion: "Arroz flameado al wok en ají amarillo con langostinos, pulpo y calamar, flambeado con pisco quebranta.",
        precio: "S/. 30.00",
        imagen: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Dúo Marino (Ceviche + Chicharrón)",
        descripcion: "La combinación perfecta: Ceviche tradicional acompañado de chicharrón crocante de pescado.",
        precio: "S/. 34.00",
        imagen: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80"
      },
      {
        nombre: "Trio Marino Especial",
        descripcion: "Ceviche de pescado + Arroz con mariscos + Chicharrón de calamar.",
        precio: "S/. 45.00",
        imagen: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80"
      }
    ]
  },
  {
    id: "bebidas",
    nombre: "Bebidas & Refrescos",
    items: [
      {
        nombre: "Chicha Morada Artesanal 1L",
        descripcion: "Elaborada con maíz morado, piña, manzana y toques de canela y clavo.",
        precio: "S/. 12.00"
      },
      {
        nombre: "Limonada Frozen 1L",
        descripcion: "Refrescante limonada granizada con toque de hierbabuena.",
        precio: "S/. 14.00"
      },
      {
        nombre: "Cerveza Personal (Pilsen / Cusqueña)",
        descripcion: "Cerveza bien helada para acompañar tu plato marino.",
        precio: "S/. 8.00"
      }
    ]
  }
];
