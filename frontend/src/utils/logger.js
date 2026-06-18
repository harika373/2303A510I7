export const Log = async (
  stack,
  level,
  pkg,
  message
) => {
  console.log({
    stack,
    level,
    package: pkg,
    message,
  });
};