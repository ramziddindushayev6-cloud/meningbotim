import asyncio
import logging
import sys
import re
from aiogram import Bot, Dispatcher, F, types
from aiogram.filters import CommandStart
from aiogram.fsm.context import FSMContext
from aiogram.fsm.state import State, StatesGroup
from aiogram.types import ReplyKeyboardMarkup, KeyboardButton, ReplyKeyboardRemove

# --- SOZLAMALAR ---
# BotFather'dan olgan TOKENni shu yerga qo'ying (qo'shtirnoq ichida)
TOKEN = "8502888530:AAFj_4nl0_M60cFwQMRYscrhXTbQj8vOvLk" 

# O'zingizning Telegram ID raqamingizni shu yerga yozing (raqam shaklida)
ADMIN_ID = 8494865985 

# --- HOLATLAR (STATES) ---
# Foydalanuvchi qaysi bosqichda ekanligini bilish uchun
class OrderState(StatesGroup):
    name = State()  # Ism kiritish holati
    phone = State() # Telefon raqam yuborish holati

# Bot va Dispatcher obyektlarini yaratamiz
bot = Bot(token=TOKEN)
dp = Dispatcher()

# --- TUGMALAR ---
# Asosiy menyu tugmasi
main_kb = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="📝 Ro'yxatdan o'tish")]
    ],
    resize_keyboard=True,
    one_time_keyboard=True
)

# Telefon raqam so'rash tugmasi (Kontakt yuborish)
phone_kb = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="📞 Telefon raqamimni yuborish", request_contact=True)]
    ],
    resize_keyboard=True,
    one_time_keyboard=True
)

# --- HANDLERS (Boshqaruvchilar) ---

# 1. /start bosilganda ishlaydi
@dp.message(CommandStart())
async def command_start_handler(message: types.Message):
    full_name = message.from_user.full_name
    await message.answer(
        f"Assalomu alaykum, {full_name}!\n\n"
        "Men Ramziddin (Dasturchi) ning shaxsiy yordamchisiman.\n"
        "Buyurtma berish yoki bog'lanish uchun ro'yxatdan o'ting.",
        reply_markup=main_kb
    )

# 2. "Ro'yxatdan o'tish" tugmasi bosilganda -> Ism so'raymiz
@dp.message(F.text == "📝 Ro'yxatdan o'tish")
async def ask_name(message: types.Message, state: FSMContext):
    await message.answer("Iltimos, to'liq ism-familiyangizni yozib yuboring:", reply_markup=ReplyKeyboardRemove())
    # Foydalanuvchini "name" holatiga o'tkazamiz
    await state.set_state(OrderState.name)

# 3. Ism yozilganda -> Telefon so'raymiz
@dp.message(OrderState.name)
async def ask_phone(message: types.Message, state: FSMContext):
    name = message.text

    # 1. Ism validatsiyasi (Tekshirish)
    # Uzunlik tekshiruvi (3 tadan kam bo'lsa)
    if len(name) < 3 or len(name) > 50:
        await message.answer("⚠️ Ism juda qisqa yoki noto'g'ri. Iltimos, to'liq ismingizni yozing.")
        return

    # Harflar tekshiruvi (faqat harf, bo'sh joy va ' belgisi. Raqamlar mumkin emas)
    # Regex: Lotin (a-z), Kirill (а-я), bo'sh joy (\s) va apostrof (')
    if not re.match(r"^[a-zA-Zа-яА-ЯёЁ\s\']+$", name):
        await message.answer("⚠️ Ismda raqamlar yoki begona belgilar bo'lmasligi kerak.\nIltimos, qaytadan to'g'ri yozing.")
        return

    # Unli harflar tekshiruvi (soxta so'zlarni, masalan 'bjdchbsdfhcbs' ni oldini olish uchun)
    vowels = "aeiouAEIOUаеёиоуыэюяАЕЁИОУЫЭЮЯ"
    if not any(char in vowels for char in name):
        await message.answer("⚠️ Iltimos, ma'noli ism kiriting.")
        return

    # Ismni xotiraga saqlaymiz
    await state.update_data(name=name)
    
    await message.answer(
        "Rahmat! Endi pastdagi tugmani bosib, telefon raqamingizni yuboring:",
        reply_markup=phone_kb
    )
    # Foydalanuvchini "phone" holatiga o'tkazamiz
    await state.set_state(OrderState.phone)

# 4. Telefon raqam yuborilganda -> Adminga jo'natamiz va tugatamiz
@dp.message(OrderState.phone)
async def finish_order(message: types.Message, state: FSMContext):
    # 1. Raqamni olish (Kontakt tugmasi yoki Yozuv orqali)
    if message.contact:
        phone_number = message.contact.phone_number
    elif message.text:
        phone_number = message.text
        # Raqamni tekshirish (faqat raqamlar va + belgisi)
        if not re.match(r"^\+?[0-9\s\-]{7,15}$", phone_number):
             await message.answer("⚠️ Iltimos, telefon raqamingizni to'g'ri yozing yoki pastdagi tugmani bosing.")
             return
    else:
        await message.answer("⚠️ Iltimos, telefon raqam yuboring.")
        return
    
    # Oldin saqlangan ismni olamiz
    data = await state.get_data()
    name = data.get("name")
    
    # 1. ADMINGA XABAR YUBORISH
    admin_text = (
        f"🔔 <b>Yangi Buyurtma/Murojaat!</b>\n\n"
        f"👤 <b>Ism:</b> {name}\n"
        f"📞 <b>Tel:</b> {phone_number}\n"
        f"🔗 <b>Username:</b> @{message.from_user.username}"
    )
    await bot.send_message(chat_id=ADMIN_ID, text=admin_text, parse_mode="HTML")

    # 2. FOYDALANUVCHIGA JAVOB
    # Avval matnni yuboramiz (muhim, stikerda xato bo'lsa ham bu boradi)
    await message.answer("✅ <b>Murojaatingiz qabul qilindi!</b>\n\nIltimos, admin javobini kuting.", parse_mode="HTML", reply_markup=main_kb)
    
    # Keyin stikerni yuboramiz (xatolik bo'lsa o'tkazib yuboradi)
    try:
        await message.answer_sticker("CAACAgIAAxkBAAELrXxlzQABs-u0oQW5_q5x5x5x5x5x5QACFgADwDZPE29sJgveGptNAg") 
    except:
        pass
    
    # Holatni tozlaymiz
    await state.clear()

async def main():
    logging.basicConfig(level=logging.INFO, stream=sys.stdout)
    await dp.start_polling(bot)

if __name__ == "__main__":
    asyncio.run(main())