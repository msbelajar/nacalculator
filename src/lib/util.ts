export const getGrade = (na: number) => {
  if (na > 100 && na < 0) {
    return "--";
  }
  if (na >= 81) {
    return "A";
  } else if (na >= 66) {
    return "B";
  } else if (na >= 51) {
    return "C";
  } else if (na >= 36) {
    return "D";
  } else {
    return "E";
  }
};
