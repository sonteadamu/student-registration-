export const companyColors = {
  // Primary brand gradient derived from provided logo image
  brandGradient: 'linear-gradient(135deg, #0f2942 0%, #1560a9 50%, #1f7bbf 100%)',
  brandSolid: '#0f2942',
};

export const applyBrandBackground = (style = {}) => ({
  ...style,
  background: companyColors.brandGradient,
});

export default companyColors;


