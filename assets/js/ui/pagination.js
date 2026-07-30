export function renderPagination(
  currentPage,
  totalPages,
  prevButton,
  nextButton,
  pageSelect,
  totalLabel,
) {
  pageSelect.innerHTML = "";
  for (let i = 1; i <= totalPages; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    if (i === currentPage) {
      option.selected = true;
    }
    pageSelect.appendChild(option);
  }
  if (currentPage === 1) {
    prevButton.disabled = true;
  } else {
    prevButton.disabled = false;
  }

  if (currentPage === totalPages) {
    nextButton.disabled = true;
  } else {
    nextButton.disabled = false;
  }
  totalLabel.textContent = `of ${totalPages}`;
}
