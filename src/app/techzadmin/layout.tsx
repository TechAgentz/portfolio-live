/** The public site is light; the admin keeps its own browser chrome colours. */
export const viewport = {
  themeColor: "#06060f",
  colorScheme: "dark",
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
