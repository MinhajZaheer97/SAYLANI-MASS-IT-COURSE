import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSession } from "./app/authSlice.js";
import {
  useCreateProductMutation,
  useDeleteProductMutation,
  useGetProductsQuery,
  productsApi,
} from "./features/products/productsApi.js";
import { supabase } from "./supabase.js";

function App() {
  const dispatch = useDispatch();
  const { session, loading: authLoading } = useSelector((state) => state.auth);
  const [authMode, setAuthMode] = useState("login");
  const [authError, setAuthError] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const { data: products = [], isLoading, error } = useGetProductsQuery(
    undefined,
    { skip: authLoading || !session },
  );
  const [
    createProduct,
    { isLoading: isCreating, error: createError },
  ] = useCreateProductMutation();
  const [
    deleteProduct,
    { isLoading: isDeleting, error: deleteError },
  ] = useDeleteProductMutation();

  useEffect(() => {
    let active = true;
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        dispatch(setSession(nextSession));
        dispatch(productsApi.util.resetApiState());
      },
    );

    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) {
        return;
      }

      if (sessionError) {
        setAuthError(sessionError.message);
      }

      dispatch(setSession(data.session));
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [dispatch]);

  async function handleAuthSubmit(event) {
    event.preventDefault();
    setAuthError("");
    setAuthMessage("");
    const formData = new FormData(event.currentTarget);
    const credentials = {
      email: formData.get("email"),
      password: formData.get("password"),
    };
    const result =
      authMode === "signup"
        ? await supabase.auth.signUp(credentials)
        : await supabase.auth.signInWithPassword(credentials);

    if (result.error) {
      setAuthError(result.error.message);
    } else if (authMode === "signup" && !result.data.session) {
      setAuthMessage("Check your email to confirm your account, then sign in.");
    }
  }

  async function handleSignOut() {
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setAuthError(signOutError.message);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const result = await createProduct({
      title: formData.get("title"),
      price: Number(formData.get("price")),
      category: formData.get("category"),
    });

    if (!result.error) {
      form.reset();
    }
  }

  if (authLoading) {
    return <main className="p-8 text-slate-700">Loading...</main>;
  }

  return (
    <main className="mx-auto min-h-screen max-w-4xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Product manager</h1>
          <p className="mt-2 text-slate-600">Add and manage your products.</p>
        </div>
        {session && (
          <button
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            onClick={handleSignOut}
            type="button"
          >
            Sign out
          </button>
        )}
      </header>

      {!session ? (
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-semibold text-slate-900">
            {authMode === "signup" ? "Create an account" : "Sign in"}
          </h2>
          <form className="grid gap-4" onSubmit={handleAuthSubmit}>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Email
              <input
                autoComplete="email"
                className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                name="email"
                required
                type="email"
              />
            </label>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              Password
              <input
                autoComplete={
                  authMode === "signup" ? "new-password" : "current-password"
                }
                className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                minLength="6"
                name="password"
                required
                type="password"
              />
            </label>
            <button
              className="w-fit rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700"
              type="submit"
            >
              {authMode === "signup" ? "Create account" : "Sign in"}
            </button>
          </form>
          <button
            className="mt-4 text-sm text-blue-700 underline"
            onClick={() => {
              setAuthMode(authMode === "signup" ? "login" : "signup");
              setAuthError("");
              setAuthMessage("");
            }}
            type="button"
          >
            {authMode === "signup"
              ? "Already have an account? Sign in"
              : "Need an account? Sign up"}
          </button>
          {authError && (
            <p className="mt-3 text-sm text-red-600" role="alert">
              {authError}
            </p>
          )}
          {authMessage && (
            <p className="mt-3 text-sm text-green-700" role="status">
              {authMessage}
            </p>
          )}
        </section>
      ) : (
        <>
          <section className="mb-8 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              Add a product
            </h2>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit}>
              <label className="grid gap-1 text-sm font-medium text-slate-700">
                Product name
                <input
                  className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                  name="title"
                  required
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-slate-700">
                Price
                <input
                  className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                  min="0.01"
                  name="price"
                  required
                  step="0.01"
                  type="number"
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-slate-700 sm:col-span-2">
                Category
                <input
                  className="rounded-md border border-slate-300 px-3 py-2 font-normal"
                  name="category"
                  required
                />
              </label>
              <div className="sm:col-span-2">
                <button
                  className="rounded-md bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
                  disabled={isCreating}
                  type="submit"
                >
                  {isCreating ? "Adding..." : "Add product"}
                </button>
                {createError && (
                  <p className="mt-2 text-sm text-red-600" role="alert">
                    {createError.data?.message || "Could not add product."}
                  </p>
                )}
              </div>
            </form>
          </section>

          <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-xl font-semibold text-slate-900">
              Your products
            </h2>
            {isLoading ? (
              <p className="text-slate-600">Loading products...</p>
            ) : error ? (
              <p className="text-red-600" role="alert">
                {error.data?.message || "Could not load products."}
              </p>
            ) : products.length === 0 ? (
              <p className="text-slate-600">No products yet.</p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {products.map((product) => (
                  <li
                    className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                    key={product.id}
                  >
                    <div>
                      <h3 className="font-medium text-slate-900">
                        {product.title}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {product.category}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="font-medium text-slate-900">
                        {Number(product.price).toLocaleString()}
                      </span>
                      <button
                        className="rounded-md border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                        disabled={isDeleting}
                        onClick={() => deleteProduct(product.id)}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {deleteError && (
              <p className="mt-3 text-sm text-red-600" role="alert">
                {deleteError.data?.message || "Could not delete product."}
              </p>
            )}
          </section>
        </>
      )}
    </main>
  );
}

export default App;
