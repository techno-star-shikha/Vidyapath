function Select({

  value,

  onChange,

  children

}) {

  return (

    <select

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

        background: "#ffffff",

        boxSizing: "border-box"

      }}

    >

      {children}

    </select>

  );

}

export default Select;