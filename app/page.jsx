import { Table } from 'antd';
import 'antd/dist/reset.css';

const columns = [
  {
    title: 'Nama',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Kelas',
    dataIndex: 'class',
    key: 'class',
  },
  {
    title: 'Nilai',
    dataIndex: 'score',
    key: 'score',
  },
];

const dataSource = [
  {
    key: '1',
    name: 'Budi',
    class: 'XII-A',
    score: 95,
  },
  {
    key: '2',
    name: 'Siti',
    class: 'XII-B',
    score: 88,
  },
  {
    key: '3',
    name: 'Joko',
    class: 'XII-A',
    score: 76,
  },
  {
    key: '4',
    name: 'Mina',
    class: 'XII-C',
    score: 91,
  },
  {
    key: '5',
    name: 'Rudi',
    class: 'XII-B',
    score: 80,
  },
  {
    key: '6',
    name: 'Dewi',
    class: 'XII-C',
    score: 98,
  },
  {
    key: '7',
    name: 'Andi',
    class: 'XII-A',
    score: 75,
  },
  {
    key: '8',
    name: 'Indah',
    class: 'XII-B',
    score: 82,
  },
  {
    key: '9',
    name: 'Yoga',
    class: 'XII-C',
    score: 90,
  },
  {
    key: '10',
    name: 'Lia',
    class: 'XII-A',
    score: 85,
  },
  {
    key: '11',
    name: 'Tono',
    class: 'XII-B',
    score: 79,
  },
  {
    key: '12',
    name: 'Rina',
    class: 'XII-C',
    score: 93,
  },
];

const TablePagination = () => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#f0f2f5'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '90%',
        maxWidth: '800px'
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Daftar Nilai Siswa</h1>
        <Table 
          columns={columns} 
          dataSource={dataSource} 
          pagination={{ pageSize: 5 }} 
        />
      </div>
    </div>
  );
};

export default TablePagination;
