'use client';

import { useState } from 'react';

export default function Page() {
  const [step, setStep] = useState('idle');
  const [fileName, setFileName] = useState('');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<any[]>([]);

  const handleUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    setStep('uploaded');

    setTimeout(() => {
      setStep('analyzing');

      let p = 0;
      const interval = setInterval(() => {
        p += 20;
        setProgress(p);

        if (p >= 100) {
          clearInterval(interval);

          const fakeErrors = [
            {
              type: '합계 불일치 오류',
              detail: '공급가 + VAT ≠ 총액',
              impact: '과지급 가능',
            },
            {
              type: '문서 중복 오류',
              detail: 'Invoice No INV-001 유사 문서 존재',
              impact: '이중 지급 위험',
            },
            {
              type: '거래 계정명 오류',
              detail: 'ABC Trading vs ABC Tradng',
              impact: '잘못된 계정 처리',
            },
          ];

          setResult(fakeErrors);
          setStep('done');
        }
      }, 300);
    }, 800);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f9fafb',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        style={{
          background: 'white',
          borderRadius: 16,
          padding: 24,
          width: '100%',
          maxWidth: 500,
          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        }}
      >
        <p style={{ fontSize: 12, color: '#999' }}>
          Beta Version · Invoice AI Engine v0.1
        </p>

        <h1 style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 6 }}>
          Invoice Validation AI
        </h1>

        <p style={{ fontSize: 14, color: '#666', marginBottom: 20 }}>
          ERP 입력 전 오류를 자동으로 탐지합니다
        </p>

        {/* 파일 업로드 */}
        <input type="file" onChange={handleUpload} />

        {/* 업로드 완료 */}
        {step === 'uploaded' && (
          <div style={{ marginTop: 15 }}>✅ 파일 업로드 완료: {fileName}</div>
        )}

        {/* 분석 중 */}
        {step === 'analyzing' && (
          <div style={{ marginTop: 20 }}>
            <p style={{ marginBottom: 8 }}>🔍 문서 분석 중...</p>

            <div
              style={{
                background: '#e5e7eb',
                borderRadius: 10,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  background: '#2563eb',
                  color: 'white',
                  padding: '4px 0',
                  textAlign: 'center',
                  transition: '0.3s',
                }}
              >
                {progress}%
              </div>
            </div>
          </div>
        )}

        {/* 결과 */}
        {step === 'done' && (
          <div style={{ marginTop: 20 }}>
            <div
              style={{
                background: '#fef3c7',
                padding: 10,
                borderRadius: 10,
                marginBottom: 15,
              }}
            >
              ⚠️ 총 3개의 문제 발견됨
            </div>

            {result.map((err, i) => (
              <div
                key={i}
                style={{
                  background: '#fee2e2',
                  padding: 12,
                  borderRadius: 10,
                  marginBottom: 10,
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#dc2626' }}>
                  {err.type}
                </div>
                <div>{err.detail}</div>
                <div style={{ fontSize: 12, color: '#666' }}>
                  영향: {err.impact}
                </div>
              </div>
            ))}

            <div
              style={{
                marginTop: 10,
                background: '#f3f4f6',
                padding: 12,
                borderRadius: 10,
              }}
            >
              💰 예상 리스크: 약 120,000원 과지급 가능성
            </div>

            {/* CTA (버튼으로 변경) */}
            <button
              style={{
                marginTop: 15,
                width: '100%',
                padding: 12,
                background: '#2563eb',
                color: 'white',
                borderRadius: 10,
              }}
              onClick={() => {
                const subject =
                  encodeURIComponent('인보이스 분석 요청드립니다');
                const body = encodeURIComponent(
                  `안녕하세요,

            데모 확인 후 실제 데이터 분석 요청드립니다.

            회사명:
            담당자:
            연락처:

            분석 요청 내용:
            `
                );

                window.location.href = `mailto:hanglint@gmail.com?subject=${subject}&body=${body}`;
              }}
            >
              실제 데이터로 분석 요청하기
            </button>

            {/* 다시 테스트 버튼 (여기만 등장) */}
            <button
              onClick={() => {
                setStep('idle');
                setFileName('');
                setResult([]);
                setProgress(0);
              }}
              style={{
                marginTop: 10,
                width: '100%',
                padding: 12,
                background: 'black',
                color: 'white',
                borderRadius: 10,
              }}
            >
              다시 테스트
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
