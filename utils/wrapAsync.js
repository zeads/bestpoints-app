// untuk menyederhanakan try catch
export const wrapAsync = (func) => {
  return (req, res, next) => {
    func(req, res, next).catch(next);
  };
};
