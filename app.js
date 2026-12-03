// Carta y reservas del día
const products = [
  { name: "V60", price: 9000, reservable: true },
  { name: "Kyoto drip", price: 12000, reservable: true },
  { name: "Siphon", price: 14000, reservable: true },
  { name: "Prensa francesa", price: 5000, reservable: false },
];
const DAILY_CUPS = 50;
const CUPS_PER_PERSON = 2;
const reservations = [{ name: "Ana", method: "Kyoto drip", cups: 2 }];

const menu = document.querySelector("#menu");
const form = document.querySelector("#booking-form");
const nameField = document.querySelector("#name");
const methodField = document.querySelector("#method");
const cupsField = document.querySelector("#cups");
const message = document.querySelector("#message");
const bookingList = document.querySelector("#booking-list");

const formatPrice = (price) => `$${price.toLocaleString("es-CO")} la taza`;
const cupsToday = () => reservations.reduce((total, r) => total + r.cups, 0);
const cupsOf = (name) =>
  reservations
    .filter((r) => r.name.toLowerCase() === name.toLowerCase())
    .reduce((total, r) => total + r.cups, 0);

// Devuelve el texto del problema, o null si la reserva es válida.
const checkReservation = (name, cups) => {
  if (name === "") return "escribe tu nombre para anotar la reserva.";
  if (!Number.isInteger(cups) || cups < 1) return "pide al menos 1 taza.";
  const already = cupsOf(name);
  if (already + cups > CUPS_PER_PERSON) {
    return `el máximo es ${CUPS_PER_PERSON} tazas por persona y ${name} ya tiene ${already}.`;
  }
  const left = DAILY_CUPS - cupsToday();
  if (cups > left) return `hoy solo quedan ${left} tazas con reserva.`;
  return null;
};

const renderMenu = () => {
  menu.replaceChildren();
  products.forEach((product) => {
    const item = document.createElement("li");
    item.textContent = `${product.name} · ${formatPrice(product.price)}`;
    menu.append(item);
  });
};

const renderMethods = () => {
  products.filter((p) => p.reservable).forEach((p) => methodField.append(new Option(p.name)));
};

const renderBookings = () => {
  bookingList.replaceChildren();
  reservations.forEach(({ name, method, cups }) => {
    const item = document.createElement("li");
    item.textContent = `${name} · ${cups} ${cups === 1 ? "taza" : "tazas"} de ${method}`;
    bookingList.append(item);
  });
};

const renderMapLink = () => {
  const link = document.createElement("a");
  link.href = `https://www.google.com/maps/embed/v1/place?key=${CONFIG.mapsKey}&q=Caf%C3%A9+La+Ladera+Medell%C3%ADn`;
  link.textContent = "Cómo llegar";
  document.querySelector("header").append(link);
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameField.value.trim();
  const cups = Number(cupsField.value);
  const problem = checkReservation(name, cups);
  if (problem) {
    message.textContent = `No se anotó: ${problem}`;
    return;
  }
  reservations.push({ name, method: methodField.value, cups });
  renderBookings();
  message.textContent = `Listo: ${cups} ${cups === 1 ? "taza" : "tazas"} de ${methodField.value} a nombre de ${name}.`;
});

renderMenu();
renderMethods();
renderBookings();
renderMapLink();
