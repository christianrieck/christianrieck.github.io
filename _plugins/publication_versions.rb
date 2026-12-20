# frozen_string_literal: true

require "bibtex"

# Each row in _data/publication_versions.yml creates two links. Keep the
# venue and year in papers.bib so the buttons follow bibliography edits.
module PublicationVersions
  def self.link_to(paper, kind)
    venue = paper[:shortvenue].to_s.strip
    venue = "#{kind} version" if venue.empty?
    label = [venue, paper[:year].to_s.strip].reject(&:empty?).join(" ")
    { "key" => paper.key, "label" => label, "kind" => kind }
  end

  def self.problem(conference, journal)
    return "unknown or missing conference key" unless conference
    return "unknown or missing journal key" unless journal
    return "both keys refer to the same paper" if conference.key == journal.key
    return "expected a journal article" unless journal.type == :article
    return "expected a conference paper" unless %i[inproceedings conference].include?(conference.type)

    # This bibliography uses @inproceedings for both workshops and conferences.
    return "workshop entry used as a conference" if conference[:abbr].to_s.strip.casecmp?("Workshop")

    nil
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  links = {}
  site.data["version_links"] = links
  pairs = site.data["publication_versions"]
  next if pairs.nil?

  unless pairs.is_a?(Array)
    Jekyll.logger.warn "Publication versions:", "Expected a list in _data/publication_versions.yml. Start each pair with '- conference:'."
    next
  end
  next if pairs.empty?

  path = site.in_source_dir("_bibliography", "papers.bib")
  unless File.file?(path)
    Jekyll.logger.warn "Publication versions:", "Cannot find #{path}. Skipping version links."
    next
  end
  papers = BibTeX.open(path).entries

  pairs.each_with_index do |pair, index|
    unless pair.is_a?(Hash)
      Jekyll.logger.warn "Publication versions:", "Skipping pair #{index + 1}: expected conference and journal keys."
      next
    end

    conference_key = pair["conference"].to_s.strip
    journal_key = pair["journal"].to_s.strip
    conference = papers[conference_key]
    journal = papers[journal_key]
    error = PublicationVersions.problem(conference, journal)
    if error
      Jekyll.logger.warn "Publication versions:", "Skipping pair #{index + 1} (#{conference_key.inspect}, #{journal_key.inspect}): #{error}."
      next
    end

    # Array union prevents duplicate buttons but permits multiple related papers.
    links[conference_key] ||= []
    links[journal_key] ||= []
    links[conference_key] |= [PublicationVersions.link_to(journal, "Journal")]
    links[journal_key] |= [PublicationVersions.link_to(conference, "Conference")]
  end
end
