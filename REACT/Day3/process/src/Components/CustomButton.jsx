function CustomButton({ color, children }) {

  const buttonStyle =
    color === "primary"
      ? "bg-blue-600 hover:bg-blue-800"
      : "bg-red-600 hover:bg-red-800";

  return (
    <button
      className={`rounded-lg px-4 py-2 font-bold text-white ${buttonStyle}`}
    >
      {children}
    </button>
    );
}

export default CustomButton;