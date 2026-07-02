import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Papa from 'papaparse';
import toast from 'react-hot-toast';
import { FiUploadCloud, FiFileText, FiCheck, FiAlertCircle } from 'react-icons/fi';
import { Card } from '../components/Common/Card';
import { Button } from '../components/Common/Button';
import api from '../services/api';

export const UploadCSV = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    if (selectedFile.type !== 'text/csv' && !selectedFile.name.endsWith('.csv')) {
      toast.error('Please upload a valid CSV file');
      return;
    }
    
    if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
      toast.error('File size exceeds 5MB limit');
      return;
    }

    setFile(selectedFile);
    setError(null);

    Papa.parse(selectedFile, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors && results.errors.length > 0) {
          setError('Error parsing CSV: ' + results.errors[0].message);
        } else {
          setPreview(results.data);
          toast.success(`Successfully parsed ${results.data.length} records`);
        }
      },
      error: (error) => {
        setError(error.message);
        toast.error('Failed to parse CSV');
      }
    });
  };

  const handleUpload = async () => {
    if (!preview || preview.length === 0) return;
    
    setLoading(true);
    
    try {
      // Map CSV fields to backend fields
      const formattedBusinesses = preview.map(row => ({
        name: row.name || row.Name || row.Company || 'Unknown Business',
        industry: row.industry || row.Industry || '',
        website: row.website || row.Website || '',
        address: row.address || row.Address || '',
        city: row.city || row.City || '',
        state: row.state || row.State || '',
        phone: row.phone || row.Phone || '',
        email: row.email || row.Email || '',
        // Can expand mapped fields based on CSV structure
      }));

      await api.bulkAddBusinesses(formattedBusinesses);
      toast.success('Businesses uploaded and scored successfully!');
      navigate('/businesses');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload businesses');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#111111]">Import Businesses</h1>
        <Button variant="outline" onClick={() => navigate('/businesses')}>Cancel</Button>
      </div>

      <Card>
        {!file ? (
          <div 
            className="border-2 border-dashed border-gray-300 rounded-[12px] p-12 text-center hover:bg-[#FFF0ED]/50 transition-colors cursor-pointer"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => document.getElementById('csv-upload').click()}
          >
            <FiUploadCloud className="mx-auto h-12 w-12 text-[#FF5841] mb-4" />
            <h3 className="text-lg font-bold text-[#111111] mb-2">Drag and drop your CSV file here</h3>
            <p className="text-sm text-[#444444] mb-4">or click to select a file</p>
            <Button type="button">Select File</Button>
            <input 
              type="file" 
              id="csv-upload" 
              className="hidden" 
              accept=".csv"
              onChange={handleFileChange}
            />
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-[12px] border border-gray-200">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-[#FFF0ED] text-[#FF5841] rounded-full">
                  <FiFileText size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#111111]">{file.name}</h4>
                  <p className="text-sm text-[#444444]">{(file.size / 1024).toFixed(2)} KB • {preview.length} records</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={() => { setFile(null); setPreview([]); setError(null); }}>
                Change File
              </Button>
            </div>

            {error && (
              <div className="p-4 bg-rose-50 text-rose-600 border border-rose-200 rounded-[12px] flex items-start gap-3">
                <FiAlertCircle className="mt-0.5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {!error && preview.length > 0 && (
              <div className="space-y-4">
                <h4 className="font-bold text-[#111111]">Data Preview (First 5 records)</h4>
                <div className="overflow-x-auto border border-gray-200 rounded-[12px]">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-gray-50">
                      <tr>
                        {Object.keys(preview[0] || {}).map(key => (
                          <th key={key} className="px-4 py-3 font-bold text-[#444444] capitalize">{key}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {preview.slice(0, 5).map((row, i) => (
                        <tr key={i}>
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="px-4 py-3 text-[#111111]">{String(val)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                
                <div className="flex justify-end gap-4 pt-4 border-t border-gray-200">
                  <Button 
                    onClick={handleUpload} 
                    disabled={loading}
                    className="flex items-center gap-2"
                  >
                    {loading ? 'Processing...' : <><FiCheck /> Import & Generate Scores</>}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};
