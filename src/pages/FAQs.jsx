import EmptyState from "../components/EmptyState.jsx";
import { useState } from "react";
import faqs from "../data/faqs.js";

import Card from "../components/Card.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Filter from "../components/Filter.jsx";
import FaqCard from "../components/FaqCard.jsx";

const CATEGORIES = [...new Set(faqs.map((f) => f.category))];

function FAQs() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = faqs.filter((f) => {
    const matchesSearch =
      f.question.toLowerCase().includes(search.toLowerCase()) ||
      f.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || f.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Frequently Asked Questions</h1>
          <p>Quick answers to common campus questions.</p>
        </div>
      </div>

      <Card className="toolbar-card">
        <div className="toolbar">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search FAQs..."
          />
          <Filter options={CATEGORIES} value={category} onChange={setCategory} />
        </div>
      </Card>

            {filtered.length === 0 ? (
        <Card>
          <EmptyState icon="❓" message="No FAQs match your search or filter." />
        </Card>
      ) : (
        <div className="faq-list">
          {filtered.map((faq) => (
            <FaqCard key={faq.id} faq={faq} />
          ))}
        </div>
      )}
    </div>
  );
}

export default FAQs;