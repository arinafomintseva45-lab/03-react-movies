import { useActionState } from "react";
import styles from "./SearchBar.module.css";
import toast from "react-hot-toast";

interface SearchBarProps {
  onSubmit: (value: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const handleSubmit = (_: unknown, formData: FormData) => {
    const query = formData.get("query") as string;

    if (!query.trim()) {
      toast.error("Please enter your search query.");
      return;
    }

    onSubmit(query.trim());
  };

  const [, formAction] = useActionState(handleSubmit, null);

  return (
    <header className={styles.header}>
      <form className={styles.form} action={formAction}>
        <input
          className={styles.input}
          type="text"
          name="query"
          placeholder="Search movies..."
          autoFocus
        />
        <button className={styles.button}>Search</button>
      </form>
    </header>
  );
}