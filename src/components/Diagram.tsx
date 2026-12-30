import React from 'react';
import { DiagramId } from '../types';

export const Diagram: React.FC<{ id: DiagramId }> = ({ id }) => {
  return (
    <div className="diagram-box" role="img" aria-label={id}>
      {id === 'boat-pull' && (
        <svg viewBox="0 0 360 150" className="diagram-svg">
          <rect x="0" y="102" width="360" height="48" fill="var(--diag-water)" opacity="0.55" />
          <line x1="0" y1="102" x2="290" y2="102" stroke="var(--accent)" strokeWidth="2" />
          <rect x="285" y="42" width="75" height="60" fill="var(--diag-wall)" stroke="var(--text-muted)" strokeWidth="1.5" />
          <circle cx="285" cy="42" r="7" fill="var(--card-bg)" stroke="var(--text)" strokeWidth="2" />
          <line x1="285" y1="42" x2="100" y2="96" stroke="var(--accent)" strokeWidth="2" strokeDasharray="none" />
          <path d="M55,102 L120,102 L108,88 L68,88 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <line x1="285" y1="42" x2="285" y2="102" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="293" y="76" fontSize="13" fill="var(--text)">h</text>
          <text x="178" y="61" fontSize="13" fill="var(--accent)">l (收绳速率 v₀)</text>
          <path d="M135,96 A35,35 0 0 0 132,102" fill="none" stroke="var(--text)" strokeWidth="1.2" />
          <text x="142" y="99" fontSize="12" fill="var(--text)">θ</text>
          <line x1="90" y1="115" x2="165" y2="115" stroke="var(--danger)" strokeWidth="2" />
          <polygon points="165,115 156,110 156,120" fill="var(--danger)" />
          <text x="115" y="132" fontSize="12" fill="var(--danger)">v_船</text>
          <line x1="245" y1="53" x2="275" y2="45" stroke="var(--text)" strokeWidth="1.5" />
          <text x="180" y="118" fontSize="12" fill="var(--text-muted)">x</text>
        </svg>
      )}

      {id === 'conical-pendulum' && (
        <svg viewBox="0 0 280 185" className="diagram-svg">
          <line x1="70" y1="20" x2="210" y2="20" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="140" y1="20" x2="140" y2="155" stroke="var(--text-muted)" strokeWidth="1.4" strokeDasharray="5 4" />
          <ellipse cx="140" cy="138" rx="68" ry="18" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="5 3" />
          <line x1="140" y1="20" x2="200" y2="130" stroke="var(--text)" strokeWidth="2" />
          <circle cx="200" cy="130" r="9" fill="var(--accent)" />
          <text x="177" y="75" fontSize="13" fill="var(--text)">l</text>
          <path d="M140,56 A36,36 0 0 0 157,51" fill="none" stroke="var(--text)" strokeWidth="1.4" />
          <text x="147" y="70" fontSize="13" fill="var(--text)">θ</text>
          <line x1="140" y1="130" x2="200" y2="130" stroke="var(--danger)" strokeWidth="1.5" />
          <text x="166" y="125" fontSize="12" fill="var(--danger)">r = l sinθ</text>
          <line x1="200" y1="139" x2="200" y2="173" stroke="var(--text)" strokeWidth="1.8" />
          <polygon points="200,175 196,166 204,166" fill="var(--text)" />
          <text x="208" y="168" fontSize="12" fill="var(--text)">mg</text>
          <text x="186" y="96" fontSize="12" fill="var(--accent)">T</text>
        </svg>
      )}

      {id === 'pulley-spring' && (
        <svg viewBox="0 0 280 185" className="diagram-svg">
          <line x1="80" y1="14" x2="200" y2="14" stroke="var(--text)" strokeWidth="2.5" />
          <path d="M140,14 L140,26 L132,31 L148,37 L132,43 L148,49 L140,54 L140,66" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <text x="155" y="42" fontSize="12" fill="var(--accent)">弹簧秤</text>
          <circle cx="140" cy="82" r="18" fill="var(--card-bg)" stroke="var(--text)" strokeWidth="2.2" />
          <circle cx="140" cy="82" r="3" fill="var(--text)" />
          <line x1="122" y1="82" x2="122" y2="132" stroke="var(--text)" strokeWidth="2" />
          <line x1="158" y1="82" x2="158" y2="120" stroke="var(--text)" strokeWidth="2" />
          <rect x="108" y="132" width="28" height="28" rx="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <text x="115" y="150" fontSize="12" fill="var(--text)">m₁</text>
          <rect x="144" y="120" width="28" height="28" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
          <text x="151" y="138" fontSize="12" fill="var(--text)">m₂</text>
          <text x="180" y="138" fontSize="11" fill="var(--text-muted)">(m₁ &gt; m₂)</text>
        </svg>
      )}

      {id === 'ring-track' && (
        <svg viewBox="0 0 280 175" className="diagram-svg">
          <circle cx="140" cy="88" r="62" fill="none" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="140" y1="26" x2="140" y2="150" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="140" cy="34" r="7" fill="var(--danger)" />
          <text x="154" y="38" fontSize="12" fill="var(--danger)">最高点 A (N₁)</text>
          <circle cx="140" cy="142" r="7" fill="var(--accent)" />
          <text x="154" y="148" fontSize="12" fill="var(--accent)">最低点 B (N₂)</text>
          <text x="146" y="88" fontSize="12" fill="var(--text-muted)">R</text>
          <line x1="140" y1="88" x2="202" y2="88" stroke="var(--text-muted)" strokeWidth="1.4" />
        </svg>
      )}

      {id === 'combo-wheel' && (
        <svg viewBox="0 0 300 175" className="diagram-svg">
          <circle cx="135" cy="78" r="52" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
          <circle cx="135" cy="78" r="24" fill="var(--card-bg)" stroke="var(--text)" strokeWidth="2" />
          <circle cx="135" cy="78" r="3" fill="var(--text)" />
          <line x1="135" y1="78" x2="187" y2="78" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="163" y="72" fontSize="12" fill="var(--accent)">R</text>
          <line x1="135" y1="78" x2="115" y2="92" stroke="var(--text)" strokeWidth="1.5" />
          <text x="115" y="75" fontSize="12" fill="var(--text)">r</text>
          <line x1="187" y1="78" x2="187" y2="128" stroke="var(--text)" strokeWidth="2" />
          <rect x="174" y="128" width="26" height="26" rx="3" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="2" />
          <text x="179" y="146" fontSize="11" fill="var(--text)">m₁</text>
          <line x1="111" y1="78" x2="111" y2="138" stroke="var(--text)" strokeWidth="2" />
          <rect x="98" y="138" width="26" height="24" rx="3" fill="var(--diag-water)" stroke="var(--accent)" strokeWidth="2" />
          <text x="103" y="155" fontSize="11" fill="var(--text)">m₂</text>
        </svg>
      )}

      {id === 'pv-cycle-tri' && (
        <svg viewBox="0 0 300 185" className="diagram-svg">
          <line x1="45" y1="150" x2="265" y2="150" stroke="var(--text)" strokeWidth="1.8" />
          <polygon points="268,150 258,145 258,155" fill="var(--text)" />
          <line x1="45" y1="150" x2="45" y2="20" stroke="var(--text)" strokeWidth="1.8" />
          <polygon points="45,17 40,27 50,27" fill="var(--text)" />
          <text x="27" y="26" fontSize="13" fill="var(--text)">p</text>
          <text x="260" y="168" fontSize="13" fill="var(--text)">V</text>
          <polygon points="90,45 90,120 215,120" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.2" />
          <circle cx="90" cy="45" r="4" fill="var(--accent)" />
          <circle cx="90" cy="120" r="4" fill="var(--accent)" />
          <circle cx="215" cy="120" r="4" fill="var(--accent)" />
          <text x="72" y="42" fontSize="12" fill="var(--text)">A</text>
          <text x="72" y="132" fontSize="12" fill="var(--text)">B</text>
          <text x="220" y="128" fontSize="12" fill="var(--text)">C</text>
          <text x="150" y="75" fontSize="12" fill="var(--accent)">等温 / 直线</text>
          <text x="90" y="166" fontSize="11" fill="var(--text-muted)">V₁</text>
          <text x="210" y="166" fontSize="11" fill="var(--text-muted)">V₂</text>
          <text x="22" y="50" fontSize="11" fill="var(--text-muted)">p₂</text>
          <text x="22" y="123" fontSize="11" fill="var(--text-muted)">p₁</text>
        </svg>
      )}

      {id === 'carnot-cycle' && (
        <svg viewBox="0 0 300 185" className="diagram-svg">
          <line x1="45" y1="150" x2="265" y2="150" stroke="var(--text)" strokeWidth="1.8" />
          <line x1="45" y1="150" x2="45" y2="20" stroke="var(--text)" strokeWidth="1.8" />
          <text x="27" y="26" fontSize="13" fill="var(--text)">p</text>
          <text x="260" y="168" fontSize="13" fill="var(--text)">V</text>
          <path d="M80,45 Q125,65 170,75 Q200,105 225,120 Q165,122 125,105 Q98,78 80,45 Z" fill="var(--accent-soft)" stroke="none" />
          <path d="M80,45 Q125,65 170,75" fill="none" stroke="var(--danger)" strokeWidth="2.4" />
          <path d="M170,75 Q200,105 225,120" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <path d="M225,120 Q165,122 125,105" fill="none" stroke="var(--text-muted)" strokeWidth="2.4" />
          <path d="M125,105 Q98,78 80,45" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <text x="68" y="42" fontSize="12" fill="var(--text)">a</text>
          <text x="174" y="70" fontSize="12" fill="var(--text)">b</text>
          <text x="230" y="124" fontSize="12" fill="var(--text)">c</text>
          <text x="112" y="118" fontSize="12" fill="var(--text)">d</text>
          <text x="122" y="49" fontSize="11" fill="var(--danger)">等温膨胀 T₁</text>
          <text x="195" y="92" fontSize="11" fill="var(--accent)">绝热</text>
          <text x="155" y="136" fontSize="11" fill="var(--text-muted)">等温压缩 T₂</text>
          <text x="66" y="90" fontSize="11" fill="var(--accent)">绝热</text>
        </svg>
      )}

      {id === 'wedge-interference' && (
        <svg viewBox="0 0 340 155" className="diagram-svg">
          <rect x="40" y="102" width="250" height="16" fill="var(--diag-wall)" stroke="var(--text)" strokeWidth="1.5" />
          <line x1="40" y1="102" x2="290" y2="52" stroke="var(--accent)" strokeWidth="2.2" />
          <rect x="160" y="78" width="24" height="24" fill="var(--card-bg)" stroke="var(--danger)" strokeWidth="1.5" opacity="0.9" />
          <text x="152" y="136" fontSize="11" fill="var(--danger)">凹槽 / 缺陷</text>
          <line x1="120" y1="22" x2="120" y2="82" stroke="var(--warn)" strokeWidth="1.8" />
          <polygon points="120,84 116,76 124,76" fill="var(--warn)" />
          <line x1="172" y1="22" x2="172" y2="73" stroke="var(--warn)" strokeWidth="1.8" />
          <polygon points="172,75 168,67 176,67" fill="var(--warn)" />
          <text x="190" y="34" fontSize="12" fill="var(--warn)">单色光 λ</text>
          <text x="92" y="99" fontSize="12" fill="var(--text)">θ</text>
          <text x="235" y="88" fontSize="12" fill="var(--accent)">空气劈尖 (n=1)</text>
        </svg>
      )}

      {id === 'double-slit' && (
        <svg viewBox="0 0 340 155" className="diagram-svg">
          <circle cx="38" cy="78" r="5" fill="var(--warn)" />
          <text x="22" y="65" fontSize="12" fill="var(--text)">S</text>
          <line x1="105" y1="20" x2="105" y2="52" stroke="var(--text)" strokeWidth="3.5" />
          <line x1="105" y1="62" x2="105" y2="94" stroke="var(--text)" strokeWidth="3.5" />
          <line x1="105" y1="104" x2="105" y2="136" stroke="var(--text)" strokeWidth="3.5" />
          <line x1="285" y1="18" x2="285" y2="138" stroke="var(--text)" strokeWidth="2.5" />
          <line x1="38" y1="78" x2="105" y2="57" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="38" y1="78" x2="105" y2="99" stroke="var(--warn)" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="105" y1="57" x2="285" y2="42" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="105" y1="99" x2="285" y2="42" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="105" y1="78" x2="285" y2="78" stroke="var(--text-muted)" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="86" y="55" fontSize="11" fill="var(--text)">S₁</text>
          <text x="86" y="106" fontSize="11" fill="var(--text)">S₂</text>
          <text x="292" y="46" fontSize="12" fill="var(--accent)">P (x)</text>
          <text x="292" y="82" fontSize="12" fill="var(--text-muted)">O</text>
          <text x="190" y="92" fontSize="12" fill="var(--text-muted)">D</text>
        </svg>
      )}

      {id === 'area-volume-2025' && (
        <svg viewBox="0 0 300 175" className="diagram-svg">
          <line x1="40" y1="145" x2="265" y2="145" stroke="var(--text)" strokeWidth="1.8" />
          <line x1="40" y1="145" x2="40" y2="18" stroke="var(--text)" strokeWidth="1.8" />
          <path d="M40,145 Q85,142 125,105 Q165,62 215,24 L215,145 Z" fill="var(--accent-soft)" opacity="0.55" />
          <path d="M40,145 Q85,142 125,105 L125,145 Z" fill="var(--warn-soft)" opacity="0.85" />
          <path d="M40,145 Q85,142 125,105 Q165,62 215,24" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="125" y1="105" x2="125" y2="145" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="215" y1="24" x2="215" y2="145" stroke="var(--text)" strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="120" y="162" fontSize="12" fill="var(--danger)">a</text>
          <text x="211" y="162" fontSize="12" fill="var(--text)">2</text>
          <text x="86" y="137" fontSize="11" fill="var(--warn)">D₂(绕y)</text>
          <text x="155" y="110" fontSize="11" fill="var(--accent)">D₁(绕x)</text>
          <text x="218" y="34" fontSize="12" fill="var(--accent)">y = 2x²</text>
        </svg>
      )}

      {id === 'concave-compare' && (
        <svg viewBox="0 0 300 175" className="diagram-svg">
          <line x1="40" y1="145" x2="265" y2="145" stroke="var(--text)" strokeWidth="1.8" />
          <line x1="40" y1="145" x2="40" y2="20" stroke="var(--text)" strokeWidth="1.8" />
          <path d="M80,105 Q135,35 225,35 L225,145 L80,145 Z" fill="var(--accent-soft)" opacity="0.7" />
          <path d="M80,105 L225,35" stroke="var(--danger)" strokeWidth="1.8" strokeDasharray="5 3" />
          <path d="M80,105 L225,105" stroke="var(--text-muted)" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d="M80,105 Q135,35 225,35" fill="none" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="80" y1="105" x2="80" y2="145" stroke="var(--text)" strokeWidth="1.5" />
          <line x1="225" y1="35" x2="225" y2="145" stroke="var(--text)" strokeWidth="1.5" />
          <text x="76" y="162" fontSize="12" fill="var(--text)">a</text>
          <text x="221" y="162" fontSize="12" fill="var(--text)">b</text>
          <text x="120" y="32" fontSize="11" fill="var(--accent)">曲线上凸: f&apos;&apos;&lt;0</text>
          <text x="148" y="88" fontSize="11" fill="var(--danger)">梯形 A₃</text>
          <text x="148" y="128" fontSize="11" fill="var(--text-muted)">矩形 A₂</text>
        </svg>
      )}
    </div>
  );
};
