import UIKit

protocol MessagesRootViewDelegate: AnyObject {
    func didSelectAsset(withID id: String)
}

final class MessagesRootView: UIView {
    weak var delegate: MessagesRootViewDelegate?

    private var cachedImages: [String: UIImage] = [:]

    override init(frame: CGRect) {
        super.init(frame: frame)
        setupUI()
    }

    required init?(coder: NSCoder) {
        super.init(coder: coder)
        setupUI()
    }

    private func cachedImage(named name: String) -> UIImage? {
        if let cached = cachedImages[name] {
            return cached
        }
        guard let image = UIImage(named: name) else { return nil }
        cachedImages[name] = image
        return image
    }

    private func setupUI() {
        backgroundColor = .systemBackground

        let gridStack = UIStackView()
        gridStack.axis = .vertical
        gridStack.spacing = 8
        gridStack.distribution = .fillEqually
        gridStack.translatesAutoresizingMaskIntoConstraints = false
        addSubview(gridStack)

        let columns = 3
        let rows = Int(ceil(Double(NitroConstants.assetIDs.count) / Double(columns)))

        for rowIndex in 0..<rows {
            let rowStack = UIStackView()
            rowStack.axis = .horizontal
            rowStack.spacing = 8
            rowStack.distribution = .fillEqually

            for colIndex in 0..<columns {
                let index = rowIndex * columns + colIndex
                guard index < NitroConstants.assetIDs.count else { continue }

                let id = NitroConstants.assetIDs[index]
                let button = UIButton(type: .custom)
                button.tag = index
                button.imageView?.contentMode = .scaleAspectFit
                button.setImage(cachedImage(named: id), for: .normal)
                button.accessibilityLabel = "Send \(id)"
                button.addTarget(self, action: #selector(imageTapped(_:)), for: .touchUpInside)
                button.heightAnchor.constraint(equalTo: button.widthAnchor).isActive = true

                rowStack.addArrangedSubview(button)
            }

            gridStack.addArrangedSubview(rowStack)
        }

        NSLayoutConstraint.activate([
            gridStack.topAnchor.constraint(equalTo: safeAreaLayoutGuide.topAnchor, constant: 16),
            gridStack.leadingAnchor.constraint(equalTo: safeAreaLayoutGuide.leadingAnchor, constant: 16),
            gridStack.trailingAnchor.constraint(equalTo: safeAreaLayoutGuide.trailingAnchor, constant: -16),
            gridStack.bottomAnchor.constraint(lessThanOrEqualTo: safeAreaLayoutGuide.bottomAnchor, constant: -16)
        ])
    }

    @objc private func imageTapped(_ sender: UIButton) {
        let selectedID = NitroConstants.assetIDs[sender.tag]
        delegate?.didSelectAsset(withID: selectedID)
    }
}
