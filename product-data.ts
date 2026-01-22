import type { Product } from './product-types'

// Simulates data from Google Sheet - replace SHEET_URL with your actual Google Sheet API endpoint
const SHEET_URL = process.env.GOOGLE_SHEET_URL || ''

export async function getProductBySku(sku: string): Promise<Product | null> {
  // In production, fetch from Google Sheet API:
  // const res = await fetch(`${SHEET_URL}?sku=${sku}`)
  // const data = await res.json()
  // return data

  // Sample product data structure matching Google Sheet columns
  const products: Record<string, Product> = {
    'BRK-2024-001': {
      sku: 'BRK-2024-001',
      name: 'Premium Ceramic Brake Pads',
      price: 89.99,
      category: 'Brake Systems',
      imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
      details: 'High-performance ceramic brake pads engineered for superior stopping power and minimal dust. Features advanced friction material technology that provides consistent braking performance across a wide temperature range. Includes hardware kit and installation guide.',
      specs: {
        'Material': 'Ceramic Composite',
        'Position': 'Front Axle',
        'Pad Thickness': '12.5mm',
        'Operating Temp': '-40°C to 400°C',
        'Noise Level': 'Ultra-Quiet',
        'Dust Production': 'Low',
        'Compatible Vehicles': '2018-2024 Sedan Models',
        'Weight': '1.2 kg per set'
      },
      warranty: '2 Year / 50,000 Mile Limited Warranty',
      relatedProducts: [
        {
          sku: 'RTR-2024-001',
          name: 'Slotted Brake Rotors',
          price: 129.99,
          imageUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=200&h=150&fit=crop'
        },
        {
          sku: 'BFL-2024-001',
          name: 'DOT 4 Brake Fluid',
          price: 24.99,
          imageUrl: 'https://images.unsplash.com/photo-1635784249936-73202b23dcc5?w=200&h=150&fit=crop'
        },
        {
          sku: 'BCL-2024-001',
          name: 'Brake Caliper Kit',
          price: 199.99,
          imageUrl: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=200&h=150&fit=crop'
        }
      ]
    },
    'RTR-2024-001': {
      sku: 'RTR-2024-001',
      name: 'Slotted Brake Rotors',
      price: 129.99,
      category: 'Brake Systems',
      imageUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop',
      details: 'Performance slotted brake rotors designed for improved heat dissipation and wet weather braking. Precision-machined slots help channel away water, gas, and debris for consistent brake feel. Direct OEM replacement with no modifications required.',
      specs: {
        'Material': 'High-Carbon Cast Iron',
        'Type': 'Slotted',
        'Diameter': '320mm',
        'Thickness': '28mm',
        'Venting': 'Cross-drilled vanes',
        'Coating': 'E-Coating anti-rust',
        'Position': 'Front Axle',
        'Sold As': 'Pair'
      },
      warranty: '3 Year / 75,000 Mile Limited Warranty',
      relatedProducts: [
        {
          sku: 'BRK-2024-001',
          name: 'Premium Ceramic Brake Pads',
          price: 89.99,
          imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=200&h=150&fit=crop'
        },
        {
          sku: 'BFL-2024-001',
          name: 'DOT 4 Brake Fluid',
          price: 24.99,
          imageUrl: 'https://images.unsplash.com/photo-1635784249936-73202b23dcc5?w=200&h=150&fit=crop'
        }
      ]
    }
  }

  return products[sku] || products['BRK-2024-001']
}
