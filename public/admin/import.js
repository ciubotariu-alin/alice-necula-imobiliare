// Pagina „Importă din link” din panoul Sveltia CMS.
// Citește un anunț de pe neculaimobiliare.ro și îl adaugă în listele de proprietăți.
// Folosește API-ul oficial CMS.registerCustomPage și React-ul expus de Sveltia (h, createClass).
(function () {
  var h = window.h;

  var css =
    ".imp{max-width:860px;margin:0 auto;padding:24px 20px 80px;font-size:15px;line-height:1.5}" +
    ".imp *{box-sizing:border-box}" +
    ".imp p{margin:0 0 16px}" +
    ".imp label,.imp .lbl{display:block;font-weight:600;margin-bottom:6px}" +
    ".imp input[type=text],.imp input[type=number],.imp select{width:100%;padding:10px 12px;font:inherit;color:inherit;background:transparent;border:1px solid #8a8a8a;border-radius:6px}" +
    ".imp input:focus-visible,.imp select:focus-visible,.imp button:focus-visible{outline:3px solid #ac614b;outline-offset:2px}" +
    ".imp button{font:inherit;cursor:pointer;color:inherit;background:transparent;border:1px solid #8a8a8a;border-radius:6px;padding:10px 18px}" +
    ".imp button:disabled{opacity:.55;cursor:default}" +
    ".imp button.main{background:#ac614b;border-color:#ac614b;color:#fff;font-weight:600}" +
    ".imp .row{display:flex;gap:10px;flex-wrap:wrap}.imp .row input{flex:1 1 320px}" +
    ".imp .grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin:16px 0}.imp .wide{grid-column:span 2}" +
    ".imp .kind{margin:24px 0}.imp button[aria-pressed=true]{background:#141414;border-color:#141414;color:#fff}" +
    ".imp .check{display:inline-flex;gap:8px;align-items:center;font-weight:400;margin:0 24px 16px 0}" +
    ".imp .photos{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px;margin:0 0 24px}" +
    ".imp .photos button{padding:0;border:3px solid transparent;overflow:hidden;aspect-ratio:4/3;background:#ddd}" +
    ".imp .photos button[aria-pressed=true]{border-color:#ac614b;background:#ddd}" +
    ".imp .photos img{display:block;width:100%;height:100%;object-fit:cover}" +
    ".imp .msg{padding:12px 16px;border-radius:6px;margin:16px 0;color:#222}" +
    ".imp .bad{background:#fbe3e0}.imp .warn{background:#fdf0d5}.imp .good{background:#e1f1e6}" +
    "@media(max-width:640px){.imp .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}";

  // Sesiunea salvată de Sveltia la conectare. Cheia e internă: de verificat când se schimbă versiunea CMS-ului.
  function token() {
    try {
      return JSON.parse(localStorage.getItem("sveltia-cms.user")).token || "";
    } catch (e) {
      return "";
    }
  }

  function post(path, body) {
    return fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token() },
      body: JSON.stringify(body),
    }).then(
      function (res) {
        return res.json().then(
          function (data) {
            if (!res.ok) throw new Error(data.error || "Ceva n-a mers. Încearcă din nou.");
            return data;
          },
          function () {
            throw new Error("Ceva n-a mers. Încearcă din nou.");
          },
        );
      },
      function () {
        throw new Error("Nu am putut trimite cererea. Verifică internetul.");
      },
    );
  }

  var notes = {
    vandut: "În anunț apare ca vândută. Prețul este cel din anunț, nu neapărat cel de vânzare. Îl poți schimba sau șterge.",
    retras: "Atenție: anunțul este marcat „retras”, deci proprietatea poate nu s-a vândut.",
    inchiriat: "Atenție: este un anunț de închiriere, nu de vânzare.",
  };

  var ImportPage = window.createClass({
    getInitialState: function () {
      return { url: "", busy: "", error: "", item: null, kind: "", photo: "", saved: false };
    },
    componentWillUnmount: function () {
      // Panoul are în memorie lista veche. Fără reîncărcare, următoarea salvare ar șterge importul.
      if (this.state.saved) window.location.reload();
    },
    read: function (event) {
      event.preventDefault();
      var self = this;
      this.setState({ busy: "read", error: "", item: null });
      post("/api/import/read", { url: this.state.url }).then(
        function (item) {
          self.setState({
            busy: "",
            item: item,
            photo: item.photos[0] || "",
            kind: item.status === "vandut" ? "sold" : item.status ? "" : "active",
          });
        },
        function (e) {
          self.setState({ busy: "", error: e.message });
        },
      );
    },
    save: function () {
      var self = this;
      var s = this.state;
      this.setState({ busy: "save", error: "" });
      post("/api/import/save", Object.assign({}, s.item, { photos: undefined, zones: undefined, kind: s.kind, photo: s.photo })).then(
        function () {
          self.setState({ busy: "", saved: true });
        },
        function (e) {
          self.setState({ busy: "", error: e.message });
        },
      );
    },
    openList: function () {
      window.location.hash = "#/collections/proprietati/entries/" + (this.state.kind === "sold" ? "vandute" : "lista");
      window.location.reload();
    },
    set: function (name, value) {
      var change = {};
      change[name] = value;
      this.setState({ item: Object.assign({}, this.state.item, change) });
    },
    field: function (name, label, type, wide) {
      var self = this;
      return h(
        "div",
        { className: wide ? "wide" : "", key: name },
        h("label", { htmlFor: "imp-" + name }, label),
        h("input", {
          id: "imp-" + name,
          type: type,
          min: type === "number" ? 0 : undefined,
          value: this.state.item[name],
          onChange: function (e) {
            self.set(name, e.target.value);
          },
        }),
      );
    },
    zoneField: function () {
      var self = this;
      return h(
        "div",
        { className: "wide", key: "neighborhood" },
        h("label", { htmlFor: "imp-neighborhood" }, "Zonă (în pagina căreia apare)"),
        h(
          "select",
          {
            id: "imp-neighborhood",
            value: this.state.item.neighborhood,
            onChange: function (e) {
              self.set("neighborhood", e.target.value);
            },
          },
          h("option", { value: "" }, "Altă zonă, fără pagină"),
          this.state.item.zones.map(function (z) {
            return h("option", { key: z.slug, value: z.slug }, z.name);
          }),
        ),
      );
    },
    check: function (name, label) {
      var self = this;
      return h(
        "label",
        { className: "check", key: name },
        h("input", {
          type: "checkbox",
          checked: this.state.item[name],
          onChange: function (e) {
            self.set(name, e.target.checked);
          },
        }),
        label,
      );
    },
    kindButton: function (kind, label) {
      var self = this;
      return h(
        "button",
        {
          type: "button",
          "aria-pressed": this.state.kind === kind,
          onClick: function () {
            self.setState({ kind: kind });
          },
        },
        label,
      );
    },
    form: function () {
      var self = this;
      var s = this.state;
      var item = s.item;
      return h(
        "div",
        null,
        h("p", { style: { marginTop: 24 } }, "Titlul din anunț: ", h("em", null, item.originalTitle)),
        notes[item.status] && h("div", { className: "msg warn" }, notes[item.status]),
        h(
          "div",
          { className: "kind" },
          h("span", { className: "lbl" }, "Unde o adăugăm?"),
          h("div", { className: "row" }, this.kindButton("active", "Activă"), this.kindButton("sold", "Vândută")),
        ),
        h(
          "div",
          { className: "grid" },
          this.field("title", "Titlu", "text", true),
          this.field("location", "Locație", "text", true),
          this.zoneField(),
          this.field("price", s.kind === "sold" ? "Preț (gol = nu apare)" : "Preț", "text"),
          this.field("rooms", "Camere", "number"),
          this.field("baths", "Băi", "number"),
          this.field("surface", "Suprafață (mp)", "number"),
        ),
        this.check("exclusive", "Reprezentare exclusivă"),
        s.kind === "active" && this.check("zeroCommission", "0% comision"),
        h(
          "span",
          { className: "lbl" },
          item.photos.length ? "Alege poza (" + item.photos.length + ")" : "Anunțul nu are poze. O poți adăuga după aceea din listă.",
        ),
        h(
          "div",
          { className: "photos" },
          item.photos.map(function (photo, i) {
            return h(
              "button",
              {
                key: photo,
                type: "button",
                "aria-pressed": s.photo === photo,
                "aria-label": "Poza " + (i + 1),
                onClick: function () {
                  self.setState({ photo: photo });
                },
              },
              h("img", { src: photo.replace("/big__", "/small__"), alt: "", loading: "lazy" }),
            );
          }),
        ),
        h(
          "button",
          { type: "button", className: "main", disabled: !s.kind || !!s.busy, onClick: this.save },
          s.busy === "save" ? "Se salvează…" : s.kind ? "Adaugă pe site" : "Alege: activă sau vândută",
        ),
      );
    },
    render: function () {
      var self = this;
      var s = this.state;
      if (s.saved) {
        return h(
          "div",
          { className: "imp" },
          h("style", null, css),
          h("div", { className: "msg good", role: "status" }, "„" + s.item.title + "” a fost salvată. Apare pe site în câteva minute."),
          h("button", { type: "button", className: "main", onClick: this.openList }, "Vezi în listă"),
          " ",
          h(
            "button",
            {
              type: "button",
              onClick: function () {
                window.location.reload();
              },
            },
            "Importă alta",
          ),
        );
      }
      return h(
        "div",
        { className: "imp" },
        h("style", null, css),
        h("p", null, "Lipește linkul unui anunț de pe neculaimobiliare.ro. Verifici datele, alegi poza și abia apoi salvezi."),
        h(
          "form",
          { onSubmit: this.read },
          h("label", { htmlFor: "imp-url" }, "Linkul anunțului"),
          h(
            "div",
            { className: "row" },
            h("input", {
              id: "imp-url",
              type: "text",
              inputMode: "url",
              autoComplete: "off",
              placeholder: "https://neculaimobiliare.ro/apartament-…",
              value: s.url,
              onChange: function (e) {
                self.setState({ url: e.target.value });
              },
            }),
            h(
              "button",
              { type: "submit", className: s.item ? "" : "main", disabled: !s.url.trim() || !!s.busy },
              s.busy === "read" ? "Se citește…" : "Citește anunțul",
            ),
          ),
        ),
        s.item && this.form(),
        s.error && h("div", { className: "msg bad", role: "alert" }, s.error),
      );
    },
  });

  window.CMS.registerCustomPage({ id: "import", label: "Importă din link", icon: "link", component: ImportPage });
})();
