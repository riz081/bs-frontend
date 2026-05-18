import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pembayaran Berhasil | Mini Soccer",
};

export default function Success() {
  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <div className="vh-100 d-flex justify-content-center align-items-center">
            <div className="col-md-4">
              <div className="border border-3 border-danger"></div>
              <div className="card bg-white shadow p-5" style={{ borderRadius: "1px" }}>
                <div className="mb-4 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="text-danger bi bi-check-circle"
                    width="75"
                    height="75"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z" />
                    <path d="M10.97 4.97a.235.235 0 0 0-.02.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05z" />
                  </svg>
                </div>
                <div className="text-center">
                  <h1 className="poppins-bold">Terima Kasih!</h1>
                  <p className="poppins-medium">
                    Pembayaran berhasil. Silahkan datang sesuai jadwal yang telah dipilih.
                  </p>
                  <Link href="/" className="btn btn-outline-danger">
                    Kembali ke Beranda
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}