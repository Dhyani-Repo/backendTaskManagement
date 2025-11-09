import bcrypt from "bcrypt";

const hashPassword = async (password: string) => {
  try {
    const saltRounds = Number(process.env.BCRYPT_SALT) || 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log("hashedPassword:", hashedPassword);
    return hashedPassword;
  } catch (error: any) {
    console.error(error);
    throw new Error(error);
  }
};

const verifyPassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  try {
    const isMatch = await bcrypt.compare(password, hashedPassword);
    console.log(`verifying password: ${isMatch}`);
    return isMatch;
  } catch (error: any) {
    console.error(error);
    throw new Error(error);
  }
};

export { hashPassword, verifyPassword };
