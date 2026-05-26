// frontend/src/pages/PengaduanDetail.jsx

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';

function PengaduanDetail() {
  const { id } = useParams();
  const [pengaduan, setPengaduan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    try {
      const token = localStorage.getItem('token');

      const response = await api.get(
        `/pengaduan/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setPengaduan(response.data);
    } catch (error) {
      console.error(
        'Gagal mengambil detail pengaduan:',
        error.response?.data || error
      );
    } finally {
      setLoading(false);
    }
  };

  const getStatusClass = (status) => {
    if (status === 'diproses') return 'status-diproses';
    if (status === 'selesai') return 'status-selesai';
    return 'status-baru';
  };

  const formatDate = (date) => {
    if (!date) return '-';

    return new Date(date).toLocaleString(
      'id-ID'
    );
  };

  if (loading) {
    return (
      <Layout title="Detail Pengaduan">
        <div className="page-container">
          <p>Memuat data...</p>
        </div>
      </Layout>
    );
  }

  if (!pengaduan) {
    return (
      <Layout title="Detail Pengaduan">
        <div className="page-container">
          <p>Data pengaduan tidak ditemukan.</p>

          <Link
            to="/mahasiswa/pengaduan"
            className="btn"
            style={{
              marginTop: '12px',
              display: 'inline-block',
            }}
          >
            Kembali
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout title="Detail Pengaduan Saya">
      <div
        className="page-container"
        style={{ maxWidth: '820px' }}
      >
        <Link
          to="/mahasiswa/pengaduan"
          style={{ fontSize: '0.85rem' }}
        >
          &larr; Kembali ke pengaduan saya
        </Link>

        <h2 style={{ marginTop: '12px' }}>
          {pengaduan.judul}
        </h2>

        <div
          style={{
            marginTop: '10px',
            marginBottom: '16px',
          }}
        >
          <p>
            <strong>Kategori:</strong>{' '}
            {pengaduan.kategori}
            <br />

            <strong>Status:</strong>{' '}
            <span
              className={`status-badge ${getStatusClass(
                pengaduan.status
              )}`}
            >
              {pengaduan.status}
            </span>
            <br />

            <strong>Dibuat:</strong>{' '}
            {formatDate(
              pengaduan.createdAt ||
                pengaduan.created_at
            )}
            <br />

            <strong>Terakhir update:</strong>{' '}
            {formatDate(
              pengaduan.updatedAt ||
                pengaduan.updated_at
            )}
          </p>
        </div>

        <div
          style={{
            background: '#020617',
            borderRadius: '10px',
            padding: '14px',
            border: '1px solid #1f2937',
            marginBottom: '18px',
          }}
        >
          <h3
            style={{
              marginTop: 0,
              fontSize: '1rem',
            }}
          >
            Isi Pengaduan
          </h3>

          <p
            style={{
              whiteSpace: 'pre-wrap',
              lineHeight: 1.5,
            }}
          >
            {pengaduan.isi}
          </p>

          {pengaduan.foto && (
            <div style={{ marginTop: '14px' }}>
              <strong>
                Foto pendukung:
              </strong>
              <br />

              <img
                src={`http://localhost:5000/${pengaduan.foto}`}
                alt="Foto pengaduan"
                style={{
                  maxWidth: '360px',
                  width: '100%',
                  borderRadius: '8px',
                  marginTop: '6px',
                }}
              />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

export default PengaduanDetail;