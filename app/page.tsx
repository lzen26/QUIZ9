'use client';
import React, { useEffect, useState } from "react";
import Head from "next/head";
import {
  Card,
  Row,
  Col,
  Typography,
  Spin,
  ConfigProvider,
  Button,
} from "antd";
import { ShoppingOutlined, ReloadOutlined } from "@ant-design/icons";
import enUS from "antd/locale/en_US";

const { Title, Text } = Typography;

// ✅ Tambahkan tipe data produk agar TypeScript tahu strukturnya
interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

export default function Home() {
  // ✅ Gunakan tipe Product[]
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchProducts = () => {
    setLoading(true);
    fetch("https://dummyjson.com/products?limit=8&sort=price")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ConfigProvider
      locale={enUS}
      theme={{
        token: {
          colorPrimary: "#a78bfa", // ungu lembut untuk dark theme
          borderRadius: 18,
          fontSize: 15,
        },
      }}
    >
      <Head>
        <title>Stylish Product Gallery</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <div
        style={{
          minHeight: "100vh",
          padding: "60px 40px",
          background: "linear-gradient(135deg, #000000 0%, #111111 100%)",
          fontFamily: "'Poppins', sans-serif",
          color: "#e9d5ff",
        }}
      >
        {/* ===== HEADER ===== */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Title
            level={2}
            style={{
              color: "#c4b5fd",
              letterSpacing: 1,
              fontWeight: 700,
              textShadow: "0 3px 10px rgba(0,0,0,0.6)",
            }}
          >
            <ShoppingOutlined /> Stylish Product Gallery
          </Title>

          <Text
            style={{
              display: "block",
              color: "#a78bfa",
              fontSize: 16,
              marginBottom: 16,
            }}
          >
            TEMUKAN PRODUK-PRODUK MAKE UP DISINI
          </Text>

          <Button
            type="primary"
            icon={<ReloadOutlined />}
            onClick={fetchProducts}
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
              border: "none",
              borderRadius: 20,
              padding: "0 20px",
              boxShadow: "0 4px 15px rgba(124, 58, 237, 0.4)",
            }}
          >
            Refresh
          </Button>
        </div>

        {/* ===== CONTENT ===== */}
        {loading ? (
          <div style={{ textAlign: "center", marginTop: 100 }}>
            <Spin size="large" />
          </div>
        ) : (
          <Row gutter={[24, 24]} justify="center">
            {products.map((p) => (
              <Col xs={24} sm={12} md={8} lg={6} key={p.id}>
                <Card
                  hoverable
                  style={{
                    borderRadius: 18,
                    overflow: "hidden",
                    background: "rgba(30,30,30,0.8)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(124,58,237,0.3)",
                    boxShadow:
                      "0 6px 20px rgba(124, 58, 237, 0.25), 0 0 10px rgba(124, 58, 237, 0.15)",
                    transition: "all 0.35s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-8px)";
                    e.currentTarget.style.boxShadow =
                      "0 10px 30px rgba(124,58,237,0.4)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 6px 20px rgba(124,58,237,0.25)";
                  }}
                  cover={
                    <img
                      alt={p.title}
                      src={p.thumbnail}
                      style={{
                        height: 200,
                        objectFit: "cover",
                        borderTopLeftRadius: 18,
                        borderTopRightRadius: 18,
                        transition: "transform 0.4s ease",
                      }}
                      onMouseOver={(e) =>
                        (e.currentTarget.style.transform = "scale(1.07)")
                      }
                      onMouseOut={(e) =>
                        (e.currentTarget.style.transform = "scale(1)")
                      }
                    />
                  }
                >
                  <Card.Meta
                    title={
                      <Text
                        strong
                        style={{
                          fontSize: 16,
                          color: "#c4b5fd",
                          textTransform: "capitalize",
                        }}
                      >
                        {p.title}
                      </Text>
                    }
                    description={
                      <Text
                        style={{
                          color: "#a78bfa",
                          fontWeight: 600,
                        }}
                      >
                        ${p.price}
                      </Text>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>
    </ConfigProvider>
  );
}
