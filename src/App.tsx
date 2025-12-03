import './App.css'
import Layout from './components/Layout'

function App() {

  // 這個陣列定義每一排的按鈕文字
  const buttonRows = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['00', '0', '.', '='] // 第一個 0 要佔兩格
  ];

  return (
    <Layout>
      <div className="max-w-xs mx-auto mt-10 p-4 border rounded shadow-lg">

        {/* 顯示螢幕 */}
        <div className="bg-gray-100 text-right p-3 mb-4 rounded text-xl font-mono h-12">
          0
        </div>

        {/* 按鈕格子 */}
        <div className="grid grid-cols-4 gap-2">

          {buttonRows.map((row, rowIndex) => 
            row.map((btn, colIndex) => {

              // 判斷這個按鈕是否是第一個 0，需要佔兩格
              const isZero = btn === '00' && rowIndex === 4 && colIndex === 0;

              // 基本樣式
              let classes = 'p-4 text-center rounded cursor-pointer';

              // 數字按鈕灰色背景
              if (btn.match(/[0-9]/)) classes += ' bg-gray-300';

              // 運算符號橘色背景白字
              if (['÷','×','-','+','='].includes(btn)) classes += ' bg-orange-400 text-white';

              // 清除鍵淺灰色背景
              if (btn === 'C') classes += ' bg-gray-200';

              // 0 按鈕佔兩格
              if (isZero) classes += ' col-span-2';

              return (
                <div key={`${rowIndex}-${colIndex}`} className={classes}>
                  {btn} {/* 顯示按鈕文字 */}
                </div>
              );
            })
          )}

        </div>
      </div>
    </Layout>
  )
}

export default App
