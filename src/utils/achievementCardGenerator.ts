import type { AppTheme } from '../types';

export interface AchievementCardParams {
  displayName: string;
  streakDays: number;
  longestStreak: number;
  rememberedCount: number;
  masteredCount: number;
  totalVocab: number;
  badgeCount: number;
  dateLabel: string;
  theme: AppTheme;
}

interface CardPalette {
  bgStart: string;
  bgMid: string;
  bgEnd: string;
  cardFill: string;
  cardBorder: string;
  statFill: string;
  statBorder: string;
  titleText: string;
  bodyText: string;
  mutedText: string;
  accentPrimary: string;
  accentSecondary: string;
  streakBgStart: string;
  streakBgEnd: string;
  streakText: string;
  pillBg: string;
  pillText: string;
  pawColor: string;
  orbColorA: string;
  orbColorB: string;
}

function getPalette(theme: AppTheme): CardPalette {
  if (theme === 'dark') {
    return {
      bgStart: '#0f172a',
      bgMid: '#0d3330',
      bgEnd: '#1e293b',
      cardFill: 'rgba(15, 23, 42, 0.86)',
      cardBorder: 'rgba(52, 211, 153, 0.35)',
      statFill: 'rgba(30, 41, 59, 0.92)',
      statBorder: 'rgba(148, 163, 184, 0.25)',
      titleText: '#f8fafc',
      bodyText: '#e2e8f0',
      mutedText: '#94a3b8',
      accentPrimary: '#34d399',
      accentSecondary: '#fbbf24',
      streakBgStart: '#f59e0b',
      streakBgEnd: '#ea580c',
      streakText: '#fffbeb',
      pillBg: 'rgba(16, 185, 129, 0.2)',
      pillText: '#6ee7b7',
      pawColor: 'rgba(52, 211, 153, 0.1)',
      orbColorA: 'rgba(16, 185, 129, 0.22)',
      orbColorB: 'rgba(245, 158, 11, 0.16)',
    };
  }
  if (theme === 'reading') {
    return {
      bgStart: '#f8efd9',
      bgMid: '#f2e4c7',
      bgEnd: '#e1eee6',
      cardFill: 'rgba(255, 250, 240, 0.92)',
      cardBorder: '#d8c5a2',
      statFill: '#fbf4e4',
      statBorder: '#e2d2b4',
      titleText: '#3b2f20',
      bodyText: '#574632',
      mutedText: '#857054',
      accentPrimary: '#0f766e',
      accentSecondary: '#b45309',
      streakBgStart: '#d97706',
      streakBgEnd: '#c2410c',
      streakText: '#fffbeb',
      pillBg: '#e8f1eb',
      pillText: '#0f766e',
      pawColor: 'rgba(180, 83, 9, 0.08)',
      orbColorA: 'rgba(15, 118, 110, 0.14)',
      orbColorB: 'rgba(217, 119, 6, 0.16)',
    };
  }
  return {
    bgStart: '#d1fae5',
    bgMid: '#ccfbf1',
    bgEnd: '#fef3c7',
    cardFill: 'rgba(255, 255, 255, 0.94)',
    cardBorder: '#a7f3d0',
    statFill: '#f8fafc',
    statBorder: '#e2e8f0',
    titleText: '#0f172a',
    bodyText: '#334155',
    mutedText: '#64748b',
    accentPrimary: '#059669',
    accentSecondary: '#d97706',
    streakBgStart: '#f59e0b',
    streakBgEnd: '#f97316',
    streakText: '#ffffff',
    pillBg: '#ecfdf5',
    pillText: '#047857',
    pawColor: 'rgba(16, 185, 129, 0.1)',
    orbColorA: 'rgba(16, 185, 129, 0.2)',
    orbColorB: 'rgba(251, 191, 36, 0.22)',
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.arcTo(x + w, y, x + w, y + radius, radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.arcTo(x + w, y + h, x + w - radius, y + h, radius);
  ctx.lineTo(x + radius, y + h);
  ctx.arcTo(x, y + h, x, y + h - radius, radius);
  ctx.lineTo(x, y + radius);
  ctx.arcTo(x, y, x + radius, y, radius);
  ctx.closePath();
}

function drawPawPrint(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  rotation: number,
  color: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  const drawToe = (tx: number, ty: number, rx: number, ry: number, rot: number) => {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  drawToe(-10, -6, 4, 5.5, -0.32);
  drawToe(0, -10.5, 4.2, 5.8, 0);
  drawToe(10, -6, 4, 5.5, 0.32);

  ctx.beginPath();
  ctx.ellipse(0, 6, 10.5, 8.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.lineTo(size * 0.32, -size * 0.32);
  ctx.lineTo(size, 0);
  ctx.lineTo(size * 0.32, size * 0.32);
  ctx.lineTo(0, size);
  ctx.lineTo(-size * 0.32, size * 0.32);
  ctx.lineTo(-size, 0);
  ctx.lineTo(-size * 0.32, -size * 0.32);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawCatMascot(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const furGrad = ctx.createLinearGradient(-20, -24, 20, 26);
  furGrad.addColorStop(0, '#fffdf9');
  furGrad.addColorStop(1, '#fef3c7');

  const earGrad = ctx.createLinearGradient(-16, -22, -6, -6);
  earGrad.addColorStop(0, '#fda4af');
  earGrad.addColorStop(1, '#fb7185');

  const collarGrad = ctx.createLinearGradient(-14, 18, 14, 26);
  collarGrad.addColorStop(0, '#10b981');
  collarGrad.addColorStop(1, '#0d9488');

  ctx.fillStyle = '#059669';
  ctx.strokeStyle = '#047857';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 2, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  drawSparkle(ctx, -31, -24, 7.5, '#fbbf24');
  drawSparkle(ctx, 32, -26, 6.2, '#f472b6');

  ctx.fillStyle = furGrad;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.4;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -4);
  ctx.lineTo(-19.5, -20.5);
  ctx.quadraticCurveTo(-19.2, -23.2, -15.2, -22.5);
  ctx.lineTo(-4, -16.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = earGrad;
  ctx.beginPath();
  ctx.moveTo(-15.6, -8.6);
  ctx.lineTo(-16.4, -18.2);
  ctx.lineTo(-8.5, -13.6);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = furGrad;
  ctx.beginPath();
  ctx.moveTo(18, -4);
  ctx.lineTo(19.5, -20.5);
  ctx.quadraticCurveTo(19.2, -23.2, 15.2, -22.5);
  ctx.lineTo(4, -16.2);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = earGrad;
  ctx.beginPath();
  ctx.moveTo(15.6, -8.6);
  ctx.lineTo(16.4, -18.2);
  ctx.lineTo(8.5, -13.6);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = furGrad;
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 3, 21.5, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 2.3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, -15.5);
  ctx.lineTo(0, -9.5);
  ctx.moveTo(-5.5, -14.5);
  ctx.lineTo(-4, -9.5);
  ctx.moveTo(5.5, -14.5);
  ctx.lineTo(4, -9.5);
  ctx.stroke();

  ctx.fillStyle = 'rgba(253, 164, 175, 0.72)';
  ctx.beginPath();
  ctx.ellipse(-13.5, 7.5, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(13.5, 7.5, 4.2, 2.6, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-12.5, 2.5);
  ctx.quadraticCurveTo(-9.2, -1.2, -6, 2.5);
  ctx.moveTo(6, 2.5);
  ctx.quadraticCurveTo(9.2, -1.2, 12.5, 2.5);
  ctx.stroke();

  ctx.fillStyle = '#fb7185';
  ctx.beginPath();
  ctx.ellipse(0, 5.4, 2.1, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(-4.8, 9.2);
  ctx.quadraticCurveTo(-2.4, 12.2, 0, 9.2);
  ctx.quadraticCurveTo(2.4, 12.2, 4.8, 9.2);
  ctx.stroke();

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(-22.5, 2.5);
  ctx.lineTo(-15.5, 3.8);
  ctx.moveTo(-23.5, 7);
  ctx.lineTo(-16, 7);
  ctx.moveTo(-21.5, 11.2);
  ctx.lineTo(-15.2, 9.8);
  ctx.moveTo(22.5, 2.5);
  ctx.lineTo(15.5, 3.8);
  ctx.moveTo(23.5, 7);
  ctx.lineTo(16, 7);
  ctx.moveTo(21.5, 11.2);
  ctx.lineTo(15.2, 9.8);
  ctx.stroke();

  ctx.strokeStyle = collarGrad;
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11.5, 19.8);
  ctx.quadraticCurveTo(0, 23.4, 11.5, 19.8);
  ctx.stroke();

  ctx.fillStyle = '#fbbf24';
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(0, 22.2, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#b45309';
  ctx.beginPath();
  ctx.arc(0, 22.8, 0.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawCrabMascot(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  const shellGrad = ctx.createLinearGradient(-16, -8, 16, 18);
  shellGrad.addColorStop(0, '#fb7185');
  shellGrad.addColorStop(0.55, '#f43f5e');
  shellGrad.addColorStop(1, '#e11d48');

  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-16, 6);
  ctx.quadraticCurveTo(-24, 7, -26, 13);
  ctx.moveTo(-15, 11);
  ctx.quadraticCurveTo(-22, 13, -23.5, 19.5);
  ctx.moveTo(-12, 15.5);
  ctx.quadraticCurveTo(-18, 18, -17.5, 24);
  ctx.moveTo(16, 6);
  ctx.quadraticCurveTo(24, 7, 26, 13);
  ctx.moveTo(15, 11);
  ctx.quadraticCurveTo(22, 13, 23.5, 19.5);
  ctx.moveTo(12, 15.5);
  ctx.quadraticCurveTo(18, 18, 17.5, 24);
  ctx.stroke();

  ctx.lineWidth = 3.8;
  ctx.beginPath();
  ctx.moveTo(-13, 0);
  ctx.quadraticCurveTo(-20, -4, -20, -12);
  ctx.moveTo(13, 0);
  ctx.quadraticCurveTo(20, -4, 20, -12);
  ctx.stroke();

  ctx.fillStyle = '#f43f5e';
  ctx.strokeStyle = '#be123c';
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.arc(-21.5, -16, 6.2, Math.PI * 0.2, Math.PI * 1.65);
  ctx.lineTo(-19.5, -14.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(21.5, -16, 6.2, Math.PI * 1.35, Math.PI * 0.8);
  ctx.lineTo(19.5, -14.5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#e11d48';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-7, -5);
  ctx.lineTo(-8.5, -11);
  ctx.moveTo(7, -5);
  ctx.lineTo(8.5, -11);
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#be123c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(-8.8, -12.8, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(8.8, -12.8, 4.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(-8, -12.8, 2.2, 0, Math.PI * 2);
  ctx.arc(8, -12.8, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-8.8, -13.8, 0.85, 0, Math.PI * 2);
  ctx.arc(7.2, -13.8, 0.85, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = shellGrad;
  ctx.strokeStyle = '#be123c';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 6.5, 17.5, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = 'rgba(254, 205, 211, 0.45)';
  ctx.beginPath();
  ctx.ellipse(-5.5, -0.5, 5.5, 2.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(253, 164, 175, 0.85)';
  ctx.beginPath();
  ctx.ellipse(-9.5, 8.5, 3, 1.8, 0, 0, Math.PI * 2);
  ctx.ellipse(9.5, 8.5, 3, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#fff1f2';
  ctx.lineWidth = 2.3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-5, 8.5);
  ctx.quadraticCurveTo(0, 12.8, 5, 8.5);
  ctx.stroke();

  ctx.restore();
}

export function generateAchievementCardDataUrl(params: AchievementCardParams): string {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return '';
  }

  const palette = getPalette(params.theme);

  const bgGrad = ctx.createLinearGradient(0, 0, size, size);
  bgGrad.addColorStop(0, palette.bgStart);
  bgGrad.addColorStop(0.55, palette.bgMid);
  bgGrad.addColorStop(1, palette.bgEnd);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = palette.orbColorA;
  ctx.beginPath();
  ctx.arc(160, 150, 220, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = palette.orbColorB;
  ctx.beginPath();
  ctx.arc(930, 920, 240, 0, Math.PI * 2);
  ctx.fill();

  drawPawPrint(ctx, 130, 920, 2.6, -0.35, palette.pawColor);
  drawPawPrint(ctx, 945, 165, 2.4, 0.35, palette.pawColor);
  drawPawPrint(ctx, 210, 260, 1.4, -0.2, palette.pawColor);
  drawPawPrint(ctx, 880, 320, 1.2, 0.4, palette.pawColor);

  const cardX = 64;
  const cardY = 64;
  const cardW = size - 128;
  const cardH = size - 128;

  ctx.save();
  ctx.shadowColor = 'rgba(15, 23, 42, 0.12)';
  ctx.shadowBlur = 32;
  ctx.shadowOffsetY = 12;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.fillStyle = palette.cardFill;
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 48);
  ctx.lineWidth = 4;
  ctx.strokeStyle = palette.cardBorder;
  ctx.stroke();

  const fontStack = '"Nunito", "Inter", system-ui, -apple-system, sans-serif';

  drawRoundedRect(ctx, 120, 114, 320, 48, 24);
  ctx.fillStyle = palette.pillBg;
  ctx.fill();
  ctx.font = `800 20px ${fontStack}`;
  ctx.fillStyle = palette.pillText;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THÀNH TÍCH HỌC TẬP', 280, 139);

  ctx.font = `700 22px ${fontStack}`;
  ctx.fillStyle = palette.mutedText;
  ctx.textAlign = 'right';
  ctx.fillText(params.dateLabel, size - 120, 139);

  drawCatMascot(ctx, size / 2, 286, 2.35);

  const cleanName = params.displayName.trim() || 'Bạn học Tiểu meo meo';
  ctx.textAlign = 'center';
  ctx.font = `900 46px ${fontStack}`;
  ctx.fillStyle = palette.titleText;
  ctx.fillText(cleanName.slice(0, 28), size / 2, 422);

  ctx.font = `700 24px ${fontStack}`;
  ctx.fillStyle = palette.mutedText;
  ctx.fillText('Hành trình chinh phục tiếng Trung mỗi ngày', size / 2, 466);

  const streakW = 540;
  const streakH = 190;
  const streakX = (size - streakW) / 2;
  const streakY = 508;

  ctx.save();
  ctx.shadowColor = 'rgba(245, 158, 11, 0.3)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  drawRoundedRect(ctx, streakX, streakY, streakW, streakH, 36);
  const streakGrad = ctx.createLinearGradient(streakX, streakY, streakX + streakW, streakY + streakH);
  streakGrad.addColorStop(0, palette.streakBgStart);
  streakGrad.addColorStop(1, palette.streakBgEnd);
  ctx.fillStyle = streakGrad;
  ctx.fill();
  ctx.restore();

  ctx.font = `800 22px ${fontStack}`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fillText('CHUỖI ĐIỂM DANH LIÊN TIẾP', size / 2, streakY + 42);

  ctx.font = `900 84px ${fontStack}`;
  ctx.fillStyle = palette.streakText;
  ctx.fillText(`${params.streakDays} NGÀY`, size / 2, streakY + 114);

  ctx.font = `700 22px ${fontStack}`;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.fillText(`Kỷ lục cá nhân: ${params.longestStreak} ngày`, size / 2, streakY + 162);

  const statsY = 738;
  const statGap = 24;
  const statW = (cardW - 112 - statGap * 2) / 3;
  const statH = 148;
  const statsStartX = cardX + 56;

  const statItems = [
    {
      label: 'ĐÃ NHỚ',
      value: `${params.rememberedCount}/${params.totalVocab}`,
      accent: palette.accentPrimary,
    },
    {
      label: 'THUỘC VỮNG',
      value: `${params.masteredCount}`,
      accent: palette.accentSecondary,
    },
    {
      label: 'HUY HIỆU',
      value: `${params.badgeCount}`,
      accent: params.theme === 'dark' ? '#c084fc' : '#7c3aed',
    },
  ];

  statItems.forEach((item, index) => {
    const x = statsStartX + index * (statW + statGap);
    drawRoundedRect(ctx, x, statsY, statW, statH, 28);
    ctx.fillStyle = palette.statFill;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = palette.statBorder;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = `800 18px ${fontStack}`;
    ctx.fillStyle = palette.mutedText;
    ctx.fillText(item.label, x + statW / 2, statsY + 46);

    ctx.font = `900 44px ${fontStack}`;
    ctx.fillStyle = item.accent;
    ctx.fillText(item.value, x + statW / 2, statsY + 102);
  });

  ctx.textAlign = 'left';
  ctx.font = `900 26px ${fontStack}`;
  ctx.fillStyle = palette.accentPrimary;
  ctx.fillText('Tiểu meo meo', cardX + 56, cardY + cardH - 58);

  ctx.font = `700 20px ${fontStack}`;
  ctx.fillStyle = palette.mutedText;
  ctx.fillText('·  Học Tiếng Trung mỗi ngày', cardX + 232, cardY + cardH - 58);

  drawCrabMascot(ctx, cardX + cardW - 92, cardY + cardH - 68, 1.55);

  return canvas.toDataURL('image/png');
}
