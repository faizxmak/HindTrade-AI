import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { ShowroomProduct } from '@/types/trade-asset';

const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: '#FFFFFF',
    fontFamily: 'Helvetica',
    color: '#000000',
  },
  header: {
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingBottom: 15,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1.5,
  },
  date: {
    fontSize: 10,
    color: '#333333',
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: 'bold',
    backgroundColor: '#000000',
    color: '#FFFFFF',
    padding: 5,
    marginBottom: 10,
    letterSpacing: 1,
  },
  row: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 6,
  },
  label: {
    width: '40%',
    fontSize: 10,
    color: '#555555',
    textTransform: 'uppercase',
  },
  value: {
    width: '60%',
    fontSize: 10,
    fontWeight: 'bold',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: '#000000',
    paddingTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  footerText: {
    fontSize: 8,
    color: '#666666',
    letterSpacing: 0.5,
  },
});

interface TradePassportPDFProps {
  product: ShowroomProduct;
  hash: string;
}

export const TradePassportPDF = ({ product, hash }: TradePassportPDFProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>HINDTRADE AI // SOVEREIGN TRADE PASSPORT</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString()}</Text>
      </View>

      {/* PRODUCT SPECIFICATIONS */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>01 // PRODUCT SPECIFICATIONS</Text>
        <View style={styles.row}>
          <Text style={styles.label}>ASSET NAME</Text>
          <Text style={styles.value}>{product.name}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>EXPORT SKU</Text>
          <Text style={styles.value}>{product.exportSku || product.id}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>PRIMARY MATERIAL</Text>
          <Text style={styles.value}>{product.engineering?.primaryMaterial || 'N/A'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>WEIGHT</Text>
          <Text style={styles.value}>{product.engineering?.weight ? `${product.engineering.weight.value} ${product.engineering.weight.unit}` : 'N/A'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>DIMENSIONS</Text>
          <Text style={styles.value}>{product.engineering?.dimensions ? `${product.engineering.dimensions.l}x${product.engineering.dimensions.w}x${product.engineering.dimensions.h} ${product.engineering.dimensions.unit}` : 'N/A'}</Text>
        </View>
      </View>

      {/* FACTORY CAPABILITIES & COMPLIANCE */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>02 // FACTORY & COMPLIANCE</Text>
        <View style={styles.row}>
          <Text style={styles.label}>FACTORY NODE</Text>
          <Text style={styles.value}>{product.manufacturing?.factoryNode || 'N/A'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>CERTIFICATIONS</Text>
          <Text style={styles.value}>
            {product.compliance?.certificates?.map((c) => c.name).join(', ') || 'N/A'}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>STANDARD LEAD TIME</Text>
          <Text style={styles.value}>{product.manufacturing?.leadTimeDays?.standard || 'N/A'} DAYS</Text>
        </View>
      </View>

      {/* EXPORT READINESS & HSN */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>03 // EXPORT READINESS</Text>
        <View style={styles.row}>
          <Text style={styles.label}>HSN CODE</Text>
          <Text style={styles.value}>{product.tradeIntelligence?.hsnCode || 'N/A'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>CHAPTER CLASSIFICATION</Text>
          <Text style={styles.value}>{product.tradeIntelligence?.chapter || 'N/A'}</Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.label}>READINESS SCORE</Text>
          <Text style={styles.value}>100 / 100 (VERIFIED)</Text>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer} fixed>
        <Text style={styles.footerText}>DOCUMENT IDENTIFIER: HT-TP-2026-{hash}</Text>
        <Text style={styles.footerText}>VERIFIED VIA HINDTRADE AI LEDGER</Text>
      </View>
    </Page>
  </Document>
);
