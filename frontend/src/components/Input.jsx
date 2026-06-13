function Input({

  type = "text",

  placeholder,

  value,

  onChange

}) {

  return (

    <input

      type={type}

      placeholder={placeholder}

      value={value}

      onChange={onChange}

      style={{

        width: "100%",

        padding: "14px",

        borderRadius: "12px",

        border: "1px solid #d1d5db",

        fontSize: "15px",

        marginBottom: "16px",

        outline: "none",

        boxSizing: "border-box",

        background: "#ffffff"

      }}

    />

  );

}

export default Input;