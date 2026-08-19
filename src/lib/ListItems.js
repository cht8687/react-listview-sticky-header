import React, { Component } from 'react'
import PropTypes from 'prop-types'

const getRenderableText = (value) => (typeof value === 'string' || typeof value === 'number' ? value : null)

export default class ListItem extends Component {
  static propTypes = {
    items: PropTypes.array.isRequired,
    styles: PropTypes.object.isRequired
  }

  render () {
    const { items, styles } = this.props
    return (
      <span>
        {
          [...items].map((item, index) => {
            const title = item ? getRenderableText(item.title) : null
            return (
              <span key={index} style={styles}>{title}<br /></span>
            )
          })
        }
      </span>
    )
  }
}
