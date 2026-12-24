class APIFeatures {
   constructor(query, queryStr) {
      this.query = query;
      this.queryStr = queryStr;
   }

   search() {
      if (typeof this.queryStr.keyword === 'string') {
         const keyword = this.queryStr.keyword.trim();

         if (keyword) {
            const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

            this.query = this.query.find({
               title: { $regex: escaped, $options: 'i' }
            });
         }
      }

      return this;
   }

   filter() {
      const filters = {};

      if (typeof this.queryStr.category === 'string') {
         const category = this.queryStr.category.trim().toLowerCase();
         if (category) filters.category = category;
      }

      if (typeof this.queryStr.tag === 'string') {
         const tag = this.queryStr.tag.trim().toLowerCase();
         if (tag) filters.tags = tag;
      }

      this.query = this.query.find(filters);
      return this;
   }

   pagination(page, limit) {
      this.query = this.query.skip((page - 1) * limit).limit(limit);
      return this;
   }
}

export default APIFeatures;