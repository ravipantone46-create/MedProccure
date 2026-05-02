package com.medpro.backend.config;

import java.math.BigDecimal;
import java.util.Arrays;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.medpro.backend.model.Category;
import com.medpro.backend.model.Product;
import com.medpro.backend.repository.CategoryRepository;
import com.medpro.backend.repository.ProductRepository;

@Component
public class DataSeeder implements CommandLineRunner {
  private final ProductRepository products;
  private final CategoryRepository categories;

  public DataSeeder(ProductRepository products, CategoryRepository categories) {
    this.products = products;
    this.categories = categories;
  }

  @Override
  public void run(String... args) {
    if (categories.count() == 0) {
      categories.saveAll(Arrays.asList(
          new Category("Diagnostic Equipment", "Blood pressure monitors, thermometers, pulse oximeters and more diagnostic tools.", 142, "https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=400&auto=format&fit=crop&q=60", "Stethoscope"),
          new Category("Cardiac Care", "ECG machines, defibrillators, cardiac monitors and heart care equipment.", 87, "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&auto=format&fit=crop&q=60", "Activity"),
          new Category("Surgical Tools", "Precision surgical instruments, kits, and accessories for operating rooms.", 234, "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&auto=format&fit=crop&q=60", "Scissors"),
          new Category("Respiratory Care", "Oxygen concentrators, ventilators, nebulizers and breathing support devices.", 96, "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&auto=format&fit=crop&q=60", "Wind"),
          new Category("Hospital Furniture", "Electric beds, examination tables, medical carts and hospital furnishings.", 178, "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop&q=60", "BedDouble"),
          new Category("Patient Monitoring", "Vital signs monitors, telemetry systems and patient tracking solutions.", 63, "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&auto=format&fit=crop&q=60", "Monitor"),
          new Category("Laboratory Equipment", "Centrifuges, analyzers, microscopes and lab testing instruments.", 115, "https://images.unsplash.com/photo-1582719471384-894fbb16f461?w=400&auto=format&fit=crop&q=60", "FlaskConical"),
          new Category("Imaging & Radiology", "X-ray machines, ultrasound systems, and medical imaging equipment.", 52, "https://images.unsplash.com/photo-1516069677018-378515003435?w=400&auto=format&fit=crop&q=60", "Microscope")
      ));
    }

    if (products.count() == 0) {
      products.saveAll(Arrays.asList(
          product("Digital Blood Pressure Monitor", "Diagnostic Equipment", "299.99", "349.99", 4.8, 124, "https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=400&auto=format&fit=crop&q=60", "Best Seller", 42, "Clinically accurate upper-arm monitor for hospitals and clinics."),
          product("Portable ECG Machine", "Cardiac Care", "1299.99", null, 4.9, 89, "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=400&auto=format&fit=crop&q=60", "New", 18, "Compact ECG machine for fast cardiac assessment and procurement teams."),
          product("Surgical Instrument Set", "Surgical Tools", "899.99", "999.99", 4.7, 56, "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&auto=format&fit=crop&q=60", null, 25, "Sterile-grade surgical instruments for operating room workflows."),
          product("Medical Oxygen Concentrator", "Respiratory Care", "1599.99", "1799.99", 4.9, 203, "https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&auto=format&fit=crop&q=60", "Top Rated", 12, "Reliable oxygen support device for continuous respiratory care."),
          product("Infrared Thermometer Pro", "Diagnostic Equipment", "79.99", "99.99", 4.6, 312, "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&auto=format&fit=crop&q=60", null, 96, "Fast non-contact thermometer for screening and clinical use."),
          product("Hospital Bed - Electric", "Hospital Furniture", "2499.99", null, 4.8, 67, "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&auto=format&fit=crop&q=60", "Premium", 8, "Adjustable electric hospital bed with durable clinical-grade frame.")
      ));
    }
  }

  private Product product(String name, String category, String price, String originalPrice, Double rating, Integer reviews, String image, String badge, Integer stock, String description) {
    BigDecimal parsedOriginalPrice = originalPrice == null ? null : new BigDecimal(originalPrice);
    return new Product(name, category, new BigDecimal(price), parsedOriginalPrice, rating, reviews, image, badge, stock, description);
  }
}
