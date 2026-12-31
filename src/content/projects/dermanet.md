---
title: 'DermaNet: Flexible-View Skin Lesion Classification'
summary: A multimodal deep learning framework integrating dermoscopic and clinical
  images, including cases where either view is missing.
status: past
period: 2024–2026
order: 1
tech:
- PyTorch
- EfficientNetV2
- Medical image analysis
highlights:
- Integrates multi-level image features and clinically motivated hierarchical predictions.
- Uses modality dropout to handle missing image views.
- Reports 49.7% Macro-F1 on MILK10k and 77.42% Micro-F1 on ISIC2019.
metadata:
- label: Research
  value: MSc thesis, Sabancı University
- label: Venue
  value: ISIC Workshop at MICCAI 2026
links:
- label: Paper
  href: https://papers.miccai.org/miccai-2026-sat/ISIC_018.html
- label: Code
  href: https://github.com/aniltanaktan/DermaNet
featured: true
---
## Overview

Dermoscopic and clinical images show complementary aspects of skin lesions. DermaNet learns from both modalities while supporting inference with only one view.

The model combines visual features across network depths and uses feature-level fusion, modality dropout, and clinically motivated hierarchical prediction.

## Research context

The work was conducted at Sabancı University as part of a TÜBİTAK-funded research collaboration with the University of Sfax. It was presented at the ISIC Skin Image Analysis Workshop at MICCAI 2026.

See the [open-access paper](https://papers.miccai.org/miccai-2026-sat/ISIC_018.html) for experimental details and limitations.
