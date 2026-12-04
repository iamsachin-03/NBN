export async function register() {
  // Imported here, not at the top: this file is also bundled for the Edge runtime, where Prisma and
  // Node built-ins can't load. Next strips this branch from the Edge bundle only in this exact form.
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startInProcessScheduler } = await import("./lib/automation/in-process");
    startInProcessScheduler();
  }
}
