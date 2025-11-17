export default function rewrites() {
  return async () => {
    return [
      {
        source: "/api/stock/:path*",
        destination: "https://m.stock.naver.com/api/stock/:path*",
      },
      {
        source: "/api/:path*",
        destination: "http://localhost/api/:path*",
      },
    ];
  };
}
