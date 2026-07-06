declare module 'jstat' {
  interface Distribution {
    pdf(x: number, ...params: number[]): number;
    cdf(x: number, ...params: number[]): number;
    inv(p: number, ...params: number[]): number;
  }

  export const jStat: {
    normal: Distribution;
    studentt: Distribution;
    centralF: Distribution;
  };
}
