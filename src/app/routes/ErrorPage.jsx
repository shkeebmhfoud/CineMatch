import { isRouteErrorResponse, useNavigate, useRouteError } from "react-router";

export default function ErrorPage() {
  const error = useRouteError();
  const navigate = useNavigate();

  let statusCode = "Error";
  let title = "Something went wrong";
  let message = "An unexpected error occurred while loading this view.";

  if (isRouteErrorResponse(error)) {
    statusCode = String(error.status);
    title = error.statusText || title;
    message = error.data?.message || message;
  } else if (error instanceof Error) {
    title = error.name || title;
    message = error.message || message;
  }

  return (
    <main className="min-h-screen bg-background text-on-surface flex items-center justify-center p-margin-mobile md:p-margin">
      <section className="w-full max-w-xl bg-surface-container border border-outline-variant rounded-xl p-space-lg md:p-space-xl flex flex-col gap-space-md">
        <div className="flex items-center justify-between gap-space-sm">
          <span className="font-metric-badge text-metric-badge uppercase bg-error-container text-on-error-container px-space-sm py-space-xs rounded-lg">
            {statusCode}
          </span>
          <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">
            Route Recovery
          </span>
        </div>

        <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-error">
          {statusCode === "404" ? "Page Not Found" : title}
        </h1>

        <p className="font-body-md text-body-md text-on-surface-variant bg-surface-container-low border border-outline-variant rounded-lg p-space-md break-words">
          {message}
        </p>

        <div className="pt-space-sm flex items-center justify-end">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="font-label-md text-label-md bg-primary text-on-primary hover:bg-primary-fixed-dim active:bg-primary-container transition-colors px-space-lg py-space-sm rounded-lg cursor-pointer">
            Back to Home
          </button>
        </div>
      </section>
    </main>
  );
}
