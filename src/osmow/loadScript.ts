export function loadScript(id: string, src: string, dataset: Record<string, string>) {
    if (document.getElementById(id)) {
      return;
    }
  
    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = true;
    script.defer = true;
  
    // Utiliser setAttribute pour les attributs data-* avec tirets
    Object.entries(dataset).forEach(([key, value]) => {
      const attributeName = `data-${key}`;
      script.setAttribute(attributeName, value);
      console.log(`loadScript: Attribut ${attributeName} = "${value}"`);
    });
  
    document.body.appendChild(script);
    
    // Vérifier que l'attribut data-article-slug est bien présent
    if (script.hasAttribute("data-article-slug")) {
      console.log("loadScript: data-article-slug confirmé =", script.getAttribute("data-article-slug"));
    } else {
      console.warn("loadScript: data-article-slug manquant sur le script");
    }
  }
  
  export function removeScript(id: string) {
    const node = document.getElementById(id);
    if (node) {
      node.remove();
    }
  }