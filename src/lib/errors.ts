/** Translate Firebase/network failures into short, human copy. */
export function friendlyFirestoreError(error: unknown): string {
  const code = String((error as { code?: string })?.code ?? "").toLowerCase();
  const message = String((error as Error)?.message ?? error).toLowerCase();

  if (code.includes("permission-denied") || message.includes("permission")) {
    return "O acesso aos projetos foi recusado. Confirma as regras do Firestore.";
  }
  if (
    code.includes("unavailable") ||
    code.includes("network") ||
    message.includes("offline") ||
    message.includes("network")
  ) {
    return "Sem ligação ao Firestore. Verifica a rede e tenta novamente.";
  }
  if (code.includes("failed-precondition")) {
    return "O Firestore precisa de configuração adicional para responder.";
  }
  if (code.includes("resource-exhausted")) {
    return "Demasiados pedidos. Aguarda um momento e tenta novamente.";
  }
  return "Não foi possível carregar os projetos. Tenta novamente.";
}
