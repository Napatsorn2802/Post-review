import { useState } from "react";

const categories = [
  "วัด", "ทะเล", "น้ำตก", "ภูเขา", "คาเฟ่",
  "ร้านอาหาร", "โรงแรม", "สวนสนุก", "สวนน้ำ", "สวนสัตว์"
];

function CreatePost() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [text, setText] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = () => {
    if (!image || !text || !category || !rating) {
      alert("กรอกให้ครบทุกช่อง!");
      return;
    }
    console.log({ image, text, category, rating });
    alert("โพสต์สำเร็จ! 🎉");
  };

  return (
    <div className="min-h-screen bg-purple-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-2xl p-10 flex flex-col gap-6">

        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-purple-700">สร้างโพสต์</h2>
          <p className="text-sm text-gray-400 mt-1">แชร์ประสบการณ์การท่องเที่ยวของคุณ</p>
        </div>

        {/* Image Upload */}
        <label className="cursor-pointer">
          {preview ? (
            <div className="relative rounded-2xl overflow-hidden h-56 w-full group">
              <img src={preview} alt="preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                <p className="text-white text-sm font-medium">คลิกเพื่อเปลี่ยนรูป</p>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-purple-200 rounded-2xl h-56 flex flex-col items-center justify-center gap-2 hover:border-purple-400 hover:bg-purple-50 transition">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-2xl">
                📷
              </div>
              <p className="text-purple-500 font-medium text-sm">คลิกเพื่ออัพโหลดรูปภาพ</p>
              <p className="text-gray-400 text-xs">PNG, JPG ขนาดไม่เกิน 10MB</p>
            </div>
          )}
          <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
        </label>

        {/* Rating */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-600">ให้คะแนน</label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="text-3xl transition-transform hover:scale-110"
              >
                <span className={(hoverRating || rating) >= star ? "text-yellow-400" : "text-gray-200"}>
                  ★
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-600">ประเภทสถานที่</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition
                  ${category === c
                    ? "bg-purple-500 text-white border-purple-500"
                    : "bg-white text-purple-500 border-purple-200 hover:border-purple-400"
                  }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Review Text */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-600">เขียนรีวิว</label>
          <textarea
            placeholder="เล่าประสบการณ์ของคุณ บรรยากาศ อาหาร หรือสิ่งที่ประทับใจ..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
            className="w-full px-4 py-3 border border-gray-200 rounded-2xl text-sm text-gray-700 outline-none resize-none focus:border-purple-400 transition placeholder-gray-300"
          />
          <p className="text-xs text-gray-300 text-right">{text.length} / 500</p>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          className="w-full bg-purple-500 hover:bg-purple-600 active:scale-[0.98] text-white font-semibold py-3.5 rounded-2xl transition-all text-base shadow-sm"
        >
          โพสต์เลย ✨
        </button>

      </div>
    </div>
  );
}

export default CreatePost;