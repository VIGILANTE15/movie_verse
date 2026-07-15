export const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

export const validateLogin = ({ email, password }) => {
  if (!isValidEmail(email)) return 'Email wajib menggunakan format yang benar.';
  if (password.length < 6) return 'Password minimal 6 karakter.';
  return '';
};

export const validateRegister = ({ name, email, password, confirmPassword }) => {
  if (!name.trim()) return 'Nama wajib diisi.';
  if (!isValidEmail(email)) return 'Email wajib menggunakan format yang benar.';
  if (password.length < 6) return 'Password minimal 6 karakter.';
  if (password !== confirmPassword) return 'Konfirmasi password tidak sama.';
  return '';
};
