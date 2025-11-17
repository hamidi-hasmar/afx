interface Props {
  text: string;
  nextFunc?: () => void;
}

function ButtonCustom({ text, nextFunc }: Props) {
  return (
    <button
      className="mt-4 border-blue-600 border bg-blue-600 text-white w-full rounded-lg p-1 hover:bg-blue-500 transition-all duration-300"
      type="submit"
      onClick={nextFunc}
    >
      {text}
    </button>
  );
}

export default ButtonCustom;
