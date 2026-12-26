/** Baixa uma sequência de imagens do geral para o detalhe: poucos quadros já cobrem o percurso inteiro. */
export function carregarQuadros(total: number, caminho: (i: number) => string, aoChegar: (i: number, img: HTMLImageElement) => void, passo = 1, jaTem: (i: number) => boolean = () => false) {
  let vivo = true;
  const ordem = new Set<number>([0, total - 1]);
  for (const salto of [16, 8, 4, 2, 1]) if (salto >= passo) for (let i = 0; i < total; i += salto) ordem.add(i);
  const fila = [...ordem].filter((i) => !jaTem(i));
  const proxima = () => {
    const i = fila.shift();
    if (i === undefined || !vivo) return;
    const img = new Image();
    img.onload = () => {
      if (!vivo) return;
      aoChegar(i, img);
      proxima();
    };
    img.onerror = proxima;
    img.src = caminho(i);
  };
  for (let k = 0; k < 5; k++) proxima();
  return () => {
    vivo = false;
  };
}
