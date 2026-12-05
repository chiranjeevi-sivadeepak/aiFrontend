import { API_BASE_URL } from "../config/api";

function GoogleAuthButton() {
  const startGoogleAuth = () => {
    window.location.href = `${API_BASE_URL}/api/auth/google`;
  };

  return (
    <button
      type="button"
      onClick={startGoogleAuth}
      className="w-full mt-4 py-3 rounded-xl font-semibold text-white bg-red-600 hover:bg-red-500 transition"
    >
      Continue with Google
    </button>
  );
}

export default GoogleAuthButton;
