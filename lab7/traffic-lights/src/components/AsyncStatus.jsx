import PropTypes from "prop-types";

const VARIANTS = {
  loading: { role: "status", className: "alert-info" },
  success: { role: "status", className: "alert-success" },
  error: { role: "alert", className: "alert-error" },
};

const AsyncStatus = ({ variant, title, children, action }) => {
  const { role, className } = VARIANTS[variant];

  return (
    <div
      role={role}
      className={`alert ${className} flex flex-wrap items-center gap-3 text-left`}
    >
      {variant === "loading" && (
        <span
          className="loading loading-spinner loading-sm"
          aria-hidden="true"
        />
      )}
      <div className="flex min-w-0 flex-1 basis-48 flex-col gap-1 wrap-break-word">
        <span className="font-semibold">{title}</span>
        {children && <span className="text-sm">{children}</span>}
      </div>
      {action}
    </div>
  );
};

AsyncStatus.propTypes = {
  variant: PropTypes.oneOf(Object.keys(VARIANTS)).isRequired,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
  action: PropTypes.node,
};

export default AsyncStatus;
