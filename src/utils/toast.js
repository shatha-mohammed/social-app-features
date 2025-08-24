import { toast } from "react-hot-toast";

export function addToast({ title, timeout = 2000, color = "success" }) {
  const opts = { duration: timeout };
  if (color === "success") return toast.success(title, opts);
  if (color === "danger" || color === "error") return toast.error(title, opts);
  return toast(title, opts);
}