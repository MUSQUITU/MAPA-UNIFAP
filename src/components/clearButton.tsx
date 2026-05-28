interface ClearButtonProps {
  onClear: () => void
}

export default function ClearButton({
  onClear,
}: ClearButtonProps) {
  return (
    <button 
    onClick={onClear}
    style={{
      position:'relative',
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      fontSize: '1rem'
    }}
    >
      ✕
    </button>
  );
}