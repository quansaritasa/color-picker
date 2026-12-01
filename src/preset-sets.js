/**
 * Preset palettes — 120 colors per category (360 text, 360 background).
 *
 * `text` is grouped by role, not hue: `Normal` (120) for body copy (greys,
 * slates, stones, dark-surface lights), `Heading` (120) for rich dark headings
 * and section titles, `Highlight` (120) for colorful emphasis. It is a superset
 * of the six hue categories `sop.md` §4 shipped. Every entry clears 4.5:1
 * against `#FFFFFF` or `#111827`, so each one reads as body text on a light or
 * a dark surface; the light rows at the end of `Normal` and `Highlight` are
 * the dark-surface ones.
 *
 * `background` holds three 120-color categories:
 * - `Vivid` (120): all 60 badge inks from sprints-planner plus the deep tier
 *   (14) and farthest-first OKLCH fill-ins — every entry clears 4.5:1 against
 *   `#111827`, sorted by hue starting at `#70B1ED` (the default background).
 * - `Pale` (120): pale washes across every hue clearing >= 3.71:1 against
 *   `#0F766E` (used by contrast suggestions for mid-tone and dark text), ending
 *   with six neutral greys lightest first.
 * - `Dark` (120): dark-mode and deep surfaces across every hue plus neutral
 *   slates and charcoals — every entry clears 4.5:1 against `#FFFFFF`, giving
 *   light text colors readable background surfaces and contrast suggestions.
 *
 * A set is only a *hint*: both sets are always on screen and a swatch writes the
 * slot the editor is showing, so any color is valid for any slot.
 */

export const PRESET_SETS = {
  text: {
    /* Ordered so neighbours look alike, the same way in every tab: the colors that
       read on white first, then the light tail for dark surfaces. Each part walks
       one tint family at a time (20° oklch hue buckets from 250°: blue, violet,
       pink, red, orange, yellow, green, teal, cyan; greys last), dark to light
       within it. `#000000` leads `Normal`: the first entry is what `options.js`
       hands a text slot with no color of its own. */
    Normal: [
      '#000000', '#020617', '#050A18', '#0A1128', '#0F172A', '#111827', '#0D1B2A', '#111B33',
      '#0B1B3A', '#14213D', '#1B263B', '#1F2937', '#1E293B', '#1E2A44', '#1B2A49', '#22304A',
      '#2B3A55', '#334155', '#374151', '#364A6B', '#424B57', '#475569', '#4B5563', '#58627F',
      '#6B7280', '#64748B', '#544E66', '#786F89', '#130212', '#25152C', '#392237', '#594157',
      '#150C14', '#483242', '#745A6A', '#250E14', '#371923', '#583741', '#694751', '#8D6973',
      '#48282B', '#160400', '#3C2519', '#503225', '#5E423D', '#73514B', '#81655A', '#160E04',
      '#2A1900', '#594732', '#756B51', '#312B13', '#655A3B', '#131904', '#373E21', '#4F5738',
      '#030C00', '#424F3F', '#5F665A', '#687B64', '#072B1E', '#385B4C', '#517565', '#031310',
      '#113B34', '#294943', '#033238', '#285259', '#476061', '#597C7E', '#174148', '#446978',
      '#171717', '#1C1917', '#292524', '#262626', '#333333', '#404040', '#44403C', '#525252',
      '#57534E', '#737373', '#94A3B8', '#9DB3D0', '#B9D0ED', '#C0C0E3', '#DCDAF8', '#BFB1CB',
      '#B39FBD', '#DAC5E4', '#FEDEEC', '#B9929D', '#CFADB2', '#F4CBD6', '#C29F8F', '#E2C3B5',
      '#C2B69B', '#D0C3A1', '#F5E6CA', '#A2A17E', '#E4D7B4', '#C3D0B4', '#EFF5DF', '#AEC2A3',
      '#CCEBD1', '#8CB2A0', '#D5FBF5', '#7BA8A8', '#9AC0C0', '#AAD8D7', '#B7DFF0', '#CEEEFE',
      '#A9C6D8', '#A3A3A3', '#B1B1B1', '#CAC1C9', '#D1D5DB', '#E5E7EB', '#F3F4F6', '#FFFFFF',
    ],
    Heading: [
      '#001470', '#172554', '#1E3A5F', '#042BA4', '#1E3A8A', '#1E40AF', '#1A57AD', '#1D4ED8',
      '#3963C1', '#4A6DA0', '#2563EB', '#0D0357', '#1E1B4B', '#18188C', '#360884', '#393558',
      '#312E81', '#3730A3', '#511EB8', '#4D4B82', '#4338CA', '#555E96', '#6A44DA', '#67678E',
      '#645BBE', '#220248', '#311344', '#2E1065', '#342241', '#3B0764', '#4D2368', '#4C1D95',
      '#581C87', '#553D72', '#7018B1', '#6F458C', '#6244A5', '#6C5A7F', '#7959A5', '#8946BA',
      '#4D014D', '#730974', '#7F2A7E', '#940395', '#7B32A0', '#9B29B3', '#2A0F24', '#650C4A',
      '#6A295D', '#783C61', '#953783', '#AD1A96', '#3D1A21', '#570221', '#6D032C', '#582738',
      '#76253A', '#861756', '#8E2A45', '#9D1C65', '#AD224F', '#9D4966', '#BB0176', '#68413E',
      '#9E091D', '#865C5E', '#A94341', '#360702', '#601004', '#771404', '#6E3410', '#755140',
      '#903E2F', '#BF2203', '#4F2703', '#92592E', '#372102', '#57430A', '#744A01', '#79681C',
      '#131F01', '#343611', '#1A2E05', '#083E13', '#04510E', '#344A29', '#365314', '#3F6212',
      '#4B6341', '#056F15', '#537842', '#052E16', '#064E3B', '#0F5132', '#14532D', '#065F46',
      '#166534', '#3B654F', '#047857', '#15803D', '#487764', '#022C22', '#134E4A', '#115E59',
      '#0F766E', '#042F2E', '#01434C', '#225C63', '#027A84', '#083344', '#164E63', '#155E75',
      '#366C77', '#0E7490', '#021C33', '#0A3D62', '#0C4A6E', '#075985', '#0369A1', '#4A718B',
    ],
    Highlight: [
      '#1E13AD', '#094E8C', '#0032E2', '#1767B3', '#3D2980', '#3245B7', '#4F10DD', '#5D48B1',
      '#4F46E5', '#6C61B0', '#506BE0', '#7854EE', '#5B21B6', '#6B21A8', '#664089', '#6D28D9',
      '#7E22CE', '#9333EA', '#701A75', '#86198F', '#864899', '#A21CAF', '#9A50C2', '#C026D3',
      '#BA01FC', '#671A48', '#94116A', '#9E4F80', '#B5439F', '#CE0999', '#9D174D', '#BE185D',
      '#DB2777', '#7F1D1D', '#881337', '#991B1B', '#B91C1C', '#9E4454', '#BE123C', '#B35851',
      '#DC2626', '#E11D48', '#78350F', '#9A3412', '#92400E', '#C2410C', '#B45309', '#854D0E',
      '#A16207', '#1E5301', '#0B6817', '#4D7C0F', '#2C84FF', '#60A5FA', '#93C5FD', '#818CF8',
      '#8F76D5', '#9B63F5', '#A78BFA', '#C084FC', '#AE6EB0', '#C75AE7', '#E31BF6', '#FD46F5',
      '#E879F9', '#DDA9F7', '#CA5E96', '#E741C4', '#D76CCF', '#CF88C8', '#F472B6', '#F68DDE',
      '#F9A8D4', '#FE1F9D', '#FF5387', '#C66878', '#EF4444', '#F87171', '#FDA4AF', '#EA580C',
      '#D0765A', '#F97316', '#F99B7E', '#BF7439', '#FB923C', '#FDBA74', '#CA8A04', '#F59E0B',
      '#EAB308', '#8F8214', '#B69836', '#B8B351', '#FACC15', '#D9DB7B', '#FDE047', '#8F9B3C',
      '#C0CC0E', '#BEF264', '#0C9B33', '#65A30A', '#75AD62', '#22C55E', '#84CC16', '#9DD384',
      '#92E62C', '#2FFD70', '#3B9F6D', '#34D399', '#40E377', '#6EE7B7', '#0D9488', '#2DB396',
      '#2DD4BF', '#15BBBD', '#67E8F9', '#0891B2', '#0BAEC8', '#22D3EE', '#1086D3', '#38BDF8',
    ],
  },
  background: {
    Vivid: [
      '#70B1ED', '#3189FD', '#9FC8F7', '#6BA5FB', '#9DB0DF', '#6D87E2', '#8D9BFB', '#8AA2E4',
      '#90AEFE', '#7E80B6', '#8075FD', '#9B8BFB', '#B0A5F2', '#AA9CCB', '#BC90FF', '#A665CB',
      '#B94BFD', '#CA6AFD', '#BB8FDE', '#D78FF6', '#DAB2F3', '#CB51D7', '#BC89C3', '#D180E1',
      '#EF58FE', '#D995D9', '#C8A2CB', '#F69EFE', '#E70CD0', '#FE77F5', '#E94EBA', '#D289BB',
      '#F186D4', '#C15F95', '#B27A96', '#EB77B6', '#C993A6', '#FF82B2', '#E197BC', '#FEA4D2',
      '#FA0C86', '#E183A1', '#FE4571', '#D5848E', '#F67591', '#DA9FA4', '#F290A2', '#D55661',
      '#FE2832', '#E8777A', '#FE8B82', '#FFABA5', '#B17564', '#F75A2E', '#F87868', '#DC8C81',
      '#DD8364', '#E89B80', '#FE8F5D', '#D76807', '#DE8F57', '#F3813F', '#D6A588', '#FC933C',
      '#E58212', '#B88007', '#CF8F43', '#DB940E', '#C69C6D', '#F29B1D', '#DCA65E', '#F6B84D',
      '#C4A040', '#D6AB1B', '#C3AF7E', '#9B8F08', '#AF9F52', '#B1A92B', '#ABA874', '#BDB55D',
      '#D9C72E', '#CEC78A', '#BAB818', '#ADBC48', '#92AC18', '#93B25A', '#A4DA23', '#6C9E08',
      '#8AC652', '#A7D582', '#6E9262', '#7FAD70', '#69B54C', '#08D02E', '#9CBC91', '#1BEC3A',
      '#0BA75D', '#51BF68', '#82B291', '#78C687', '#5CE483', '#55BB96', '#10D095', '#51CAA7',
      '#0BA28F', '#76C2B2', '#31E1C7', '#39BAB4', '#09CBC5', '#6DB2BA', '#30C7D1', '#83D4DC',
      '#0A9DB2', '#1FB8CF', '#04C4F0', '#6DBEDC', '#37ACD9', '#0A96D6', '#7FAACE', '#0EB0FD',
    ],
    Pale: [
      '#BFDBFE', '#DBEAFE', '#EFF6FF', '#D3DFF3', '#CFD6F6', '#D8D4EA', '#E0D8FD', '#E5E0FA',
      '#EDE9FE', '#F3E8FF', '#E8D6F4', '#F0D1FF', '#FCE1FC', '#EAD7E8', '#FDCCF4', '#FBCFE8',
      '#FAD9EC', '#FCE7F3', '#F9D2DC', '#E2D4D5', '#FFE4E6', '#FEF2F2', '#FECACA', '#F1D7D2',
      '#FDE6DB', '#F1D0BE', '#E5D4C3', '#FECDA7', '#FFDAB9', '#FDE4CF', '#FED7AA', '#FFEDD5',
      '#FFF7ED', '#E7D5B7', '#FBD190', '#FFE0A3', '#FAE1B8', '#F0DDA9', '#F3E097', '#F0E4C3',
      '#FDE68A', '#FDEAB6', '#FFECA2', '#FEF3C7', '#FFFBEB', '#DFDAAC', '#E4DB91', '#E2DFC9',
      '#EFEECB', '#FBF6AE', '#D7DBBA', '#DCE4AF', '#E3ECA2', '#EDF0BA', '#EAF4AA', '#D4E69E',
      '#DFEAC1', '#E6F0D3', '#EBFEB5', '#ECFCCB', '#F7FEE7', '#C7E2AE', '#D5F9BA', '#B6E4A7',
      '#B8E5BA', '#CDE7C7', '#C1F0B2', '#D3F3C9', '#DFF1DF', '#DCFDD8', '#CBDDCD', '#C0E1CC',
      '#AFEEBB', '#C7F0D5', '#BBF7D0', '#DCFCE7', '#F0FDF4', '#9AE8C1', '#B6EDCE', '#D6E9DF',
      '#D1FAE5', '#ECFDF5', '#C4DED7', '#A4E8D2', '#9BF1D0', '#BCE9DC', '#A7FDDC', '#BAFBE8',
      '#D8F2EA', '#8AE9D6', '#9EE8DF', '#99F6E4', '#CCFBF1', '#E6FFFB', '#F0FDFA', '#B6E1E0',
      '#8CF0EC', '#B0FCF4', '#83E8EB', '#C8E4E7', '#A6EDF0', '#8FF3FD', '#A8FAFF', '#D0FCFD',
      '#86E4FC', '#A2E1EC', '#A4EBFE', '#BAEFF8', '#CDF5FF', '#B7DFEB', '#C5DBE9', '#BAE6FD',
      '#E0F2FE', '#F0F9FF', '#FAFAFA', '#F9FAFB', '#F5F5F5', '#F3F4F6', '#E5E7EB', '#D1D5DB',
    ],
    Dark: [
      '#1F2937', '#063E7D', '#334155', '#374151', '#425979', '#0C5EB8', '#0B1120', '#0F172A',
      '#111827', '#1E293B', '#0F2A6C', '#09309C', '#314673', '#2047A6', '#5B616C', '#090148',
      '#1B174F', '#12016C', '#1B1289', '#3C2EA4', '#41519A', '#24025F', '#311971', '#2F2856',
      '#36347D', '#4E4A6F', '#4F3D97', '#524BC2', '#585B8D', '#12022A', '#450687', '#4D3A77',
      '#6437AE', '#694BA5', '#230D38', '#51247A', '#5E1C94', '#34034A', '#590369', '#49255D',
      '#693386', '#734E89', '#8236A8', '#311630', '#513450', '#760577', '#643163', '#564C55',
      '#892289', '#270121', '#49033F', '#69165B', '#744669', '#8F3B7E', '#452338', '#591E44',
      '#812762', '#68013F', '#9B1262', '#300C15', '#450018', '#622C38', '#870037', '#7A354D',
      '#942C49', '#75575C', '#AD1B4D', '#421B1F', '#5E041A', '#210102', '#790C16', '#94151F',
      '#914744', '#B01D28', '#611E13', '#4B302B', '#6D433B', '#953307', '#4F2104', '#613115',
      '#7A2A06', '#371801', '#783F09', '#7C5828', '#5E4205', '#3D390F', '#605A1E', '#2A2B02',
      '#58594D', '#385107', '#446401', '#536936', '#415736', '#011A02', '#0C290D', '#003C06',
      '#243623', '#1A601E', '#1E7424', '#174B2A', '#1B714C', '#4D6859', '#2F4F47', '#015E4E',
      '#00423B', '#032729', '#326A72', '#375560', '#1B6793', '#0D3A5F', '#185383', '#0A0A0A',
      '#171717', '#18181B', '#1C1917', '#292524', '#262626', '#27272A', '#3F3F46', '#404040',
    ],
  },
};
