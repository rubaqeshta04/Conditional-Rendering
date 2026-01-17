function Button({ name, children }) {
  return (
    <div>
      {name == null || name == "" ? (
        <div></div>
      ) : (
        <button className="bg-[#770071] text-white font-bold p-2 rounded-xl hover:bg-purple-400 hover:text-black">
          {name}
          {children}
        </button>
      )}
    </div>
  );
}

export default Button;
