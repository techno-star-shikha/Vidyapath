function Button({

  children,

  onClick,

  disabled = false

}) {

  return (

    <button

      onClick={onClick}

      disabled={disabled}

      style={{

        background:
          "linear-gradient(135deg,#2563eb,#3b82f6)",

        color: "white",

        border: "none",

        borderRadius: "14px",

        padding: "14px 24px",

        fontSize: "16px",

        fontWeight: "600",

        cursor: disabled
          ? "not-allowed"
          : "pointer",

        boxShadow:
          "0 8px 20px rgba(37,99,235,0.25)",

        transition: "0.2s",

        marginRight: "12px"

      }}

    >

      {children}

    </button>

  );

}

export default Button;